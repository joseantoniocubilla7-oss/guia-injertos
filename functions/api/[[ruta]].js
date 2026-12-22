/* Graftia Ortho: accesos automáticos con Mercado Pago.
   Un solo archivo (Cloudflare Pages Functions) que atiende todo lo que empieza con /api/:
     POST /api/suscribir   crea la suscripción en Mercado Pago y devuelve el link de pago
     POST /api/mp-webhook  recibe los avisos de Mercado Pago, genera el código y lo envía por email
     POST /api/validar     dice si un código está vigente
     POST /api/reenviar    reenvía el código a quien ya tiene suscripción activa
     GET  /api/estado      muestra si la configuración está completa (sin revelar secretos)

   Configuración (Cloudflare Pages > Settings):
     KV binding:  ACCESOS
     Variables:   MP_ACCESS_TOKEN, MP_WEBHOOK_SECRET, RESEND_API_KEY   (secretas)
                  FROM_EMAIL, SITE_URL, PRECIO_ARS, REPLY_TO           (opcionales salvo las primeras)
*/

const MP = "https://api.mercadopago.com";
const ALFABETO = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const leer = async (request) => {
  try { return (await request.json()) || {}; } catch (e) { return {}; }
};
const sitio = (env) => (env.SITE_URL || "https://guiadeinjertos.com").replace(/\/+$/, "");
const normalizar = (c) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const emailValido = (e) => typeof e === "string" && e.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

function nuevoCodigo() {
  const letras = [];
  while (letras.length < 8) {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    for (const b of bytes) {
      if (b < 248 && letras.length < 8) letras.push(ALFABETO[b % 31]); // 248 = 31 * 8, evita sesgo
    }
  }
  const s = letras.join("");
  return `GRAF-${s.slice(0, 4)}-${s.slice(4)}`;
}

async function codigoLibre(env) {
  for (let i = 0; i < 5; i++) {
    const c = nuevoCodigo();
    if (!(await env.ACCESOS.get("code:" + normalizar(c)))) return c;
  }
  throw new Error("no_se_pudo_generar_codigo");
}

const vigente = (reg) => !!reg && reg.status === "active" && (!reg.hasta || reg.hasta > Date.now());

async function guardar(env, reg) {
  const v = JSON.stringify(reg);
  await env.ACCESOS.put("code:" + normalizar(reg.codigo), v);
  await env.ACCESOS.put("sub:" + reg.sub, v);
  await env.ACCESOS.put("email:" + reg.email, v);
}

/* ---------- Email ---------- */
async function enviarCodigo(env, reg) {
  const url = sitio(env);
  const texto =
    `Hola,\n\nGracias por suscribirte a Graftia Ortho. Este es tu código de acceso completo:\n\n    ${reg.codigo}\n\n` +
    `Cómo usarlo:\n1. Entrá a ${url}\n2. Abrí cualquier ficha con candado\n3. Escribí el código y tocá "Desbloquear"\n\n` +
    `El acceso queda guardado en ese dispositivo. En otro dispositivo, volvé a escribir el código.\n` +
    `Si dejás de pagar la suscripción, el código deja de funcionar. Podés cancelarla cuando quieras desde tu cuenta de Mercado Pago.\n\n` +
    `Si tenés algún problema, respondé este email.\n\nGraftia Ortho`;
  const html =
    `<div style="font-family:Arial,Helvetica,sans-serif;color:#0B2239;max-width:520px;line-height:1.5">` +
    `<p>Hola,</p><p>Gracias por suscribirte a <b>Graftia Ortho</b>. Este es tu código de acceso completo:</p>` +
    `<p style="font-size:24px;font-weight:700;letter-spacing:2px;background:#F2F6FA;border:1px dashed #004884;border-radius:10px;padding:14px 18px;display:inline-block">${reg.codigo}</p>` +
    `<p><b>Cómo usarlo</b></p><ol><li>Entrá a <a href="${url}">${url.replace(/^https?:\/\//, "")}</a></li>` +
    `<li>Abrí cualquier ficha con candado</li><li>Escribí el código y tocá <i>Desbloquear</i></li></ol>` +
    `<p>El acceso queda guardado en ese dispositivo. En otro dispositivo, volvé a escribir el código.</p>` +
    `<p style="color:#4a5b6c;font-size:14px">Si dejás de pagar la suscripción, el código deja de funcionar. Podés cancelarla cuando quieras desde tu cuenta de Mercado Pago. ` +
    `Si tenés algún problema, respondé este email.</p></div>`;
  const cuerpo = {
    from: env.FROM_EMAIL || "Graftia Ortho <accesos@guiadeinjertos.com>",
    to: [reg.email],
    subject: "Tu código de acceso a Graftia Ortho",
    html,
    text: texto,
  };
  if (env.REPLY_TO) cuerpo.reply_to = env.REPLY_TO;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify(cuerpo),
  });
  if (!r.ok) throw new Error("resend_" + r.status);
}

/* ---------- POST /api/suscribir ---------- */
async function suscribir(request, env) {
  const { email } = await leer(request);
  const mail = String(email || "").trim().toLowerCase();
  if (!emailValido(mail)) return json({ error: "email_invalido" }, 400);
  const previo = await env.ACCESOS.get("email:" + mail, "json");
  if (vigente(previo)) return json({ error: "ya_activo" }, 409);

  const ref = crypto.randomUUID();
  const cuerpo = {
    reason: "Graftia Ortho: acceso completo",
    external_reference: ref,
    payer_email: mail,
    back_url: sitio(env) + "/?pago=ok",
    auto_recurring: {
      frequency: 1,
      frequency_type: "months",
      transaction_amount: Number(env.PRECIO_ARS || 4935),
      currency_id: "ARS",
    },
    status: "pending",
  };
  const r = await fetch(MP + "/preapproval", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.MP_ACCESS_TOKEN}`,
      "content-type": "application/json",
      "X-Idempotency-Key": ref,
    },
    body: JSON.stringify(cuerpo),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.init_point) {
    console.log("mp_crear_fallo", r.status, JSON.stringify(d).slice(0, 300));
    return json({ error: "mp_error" }, 502);
  }
  await env.ACCESOS.put("pend:" + ref, JSON.stringify({ email: mail, creado: Date.now() }), {
    expirationTtl: 60 * 60 * 24 * 30,
  });
  return json({ ok: true, url: d.init_point });
}

/* ---------- Firma del webhook ---------- */
async function hmacHex(secreto, mensaje) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(secreto), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const f = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(mensaje));
  return Array.from(new Uint8Array(f), (b) => b.toString(16).padStart(2, "0")).join("");
}
function iguales(a, b) {
  if (a.length !== b.length) return false;
  let x = 0;
  for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return x === 0;
}
async function firmaValida(request, dataId, secreto) {
  const firma = request.headers.get("x-signature") || "";
  const reqId = request.headers.get("x-request-id") || "";
  let ts = "", v1 = "";
  for (const parte of firma.split(",")) {
    const [k, v] = parte.split("=").map((s) => (s || "").trim());
    if (k === "ts") ts = v; else if (k === "v1") v1 = v;
  }
  if (!ts || !v1) return false;
  let manifest = "";
  if (dataId) manifest += `id:${String(dataId).toLowerCase()};`;
  if (reqId) manifest += `request-id:${reqId};`;
  manifest += `ts:${ts};`;
  return iguales(await hmacHex(secreto, manifest), v1);
}

/* ---------- POST /api/mp-webhook ---------- */
async function procesarSuscripcion(env, id) {
  const r = await fetch(`${MP}/preapproval/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${env.MP_ACCESS_TOKEN}` },
  });
  if (!r.ok) throw new Error("mp_get_" + r.status); // devuelve 500 y Mercado Pago reintenta
  const s = await r.json();
  let reg = await env.ACCESOS.get("sub:" + id, "json");

  if (s.status === "authorized") {
    if (!reg) {
      const pend = s.external_reference ? await env.ACCESOS.get("pend:" + s.external_reference, "json") : null;
      if (!pend) { console.log("suscripcion_ajena", id); return; } // no la creó esta web
      const previo = await env.ACCESOS.get("email:" + pend.email, "json");
      reg = {
        codigo: previo && previo.codigo ? previo.codigo : await codigoLibre(env),
        email: pend.email,
        sub: id,
        status: "active",
        emailed: false,
        creado: Date.now(),
      };
    } else if (reg.status !== "active" || reg.hasta) {
      reg.status = "active";
      delete reg.hasta;
    }
    await guardar(env, reg);
    if (!reg.emailed) {
      await enviarCodigo(env, reg);
      reg.emailed = true;
      await guardar(env, reg);
    }
  } else if (reg && (s.status === "cancelled" || s.status === "paused")) {
    const prox = s.next_payment_date ? Date.parse(s.next_payment_date) : 0;
    if (prox > Date.now()) { reg.status = "active"; reg.hasta = prox; } // ya pagó este período
    else { reg.status = "revoked"; delete reg.hasta; }
    await guardar(env, reg);
  }
}

async function webhook(request, env) {
  if (!env.MP_WEBHOOK_SECRET || !env.MP_ACCESS_TOKEN) return json({ error: "sin_configurar" }, 500);
  const url = new URL(request.url);
  const evento = await leer(request);
  const dataId = url.searchParams.get("data.id") || (evento.data && evento.data.id) || "";
  if (!(await firmaValida(request, url.searchParams.get("data.id") || dataId, env.MP_WEBHOOK_SECRET))) {
    return json({ error: "firma_invalida" }, 401);
  }
  const tipo = evento.type || url.searchParams.get("type") || url.searchParams.get("topic") || "";
  if (tipo === "subscription_preapproval" && dataId) await procesarSuscripcion(env, String(dataId));
  return json({ ok: true });
}

/* ---------- POST /api/validar ---------- */
async function validar(request, env) {
  const { codigo } = await leer(request);
  const n = normalizar(codigo);
  if (n.length < 8 || n.length > 20) return json({ ok: false });
  const reg = await env.ACCESOS.get("code:" + n, "json");
  return json({ ok: vigente(reg) });
}

/* ---------- POST /api/reenviar ---------- */
async function reenviar(request, env) {
  const { email } = await leer(request);
  const mail = String(email || "").trim().toLowerCase();
  if (!emailValido(mail)) return json({ error: "email_invalido" }, 400);
  if (await env.ACCESOS.get("rl:" + mail)) return json({ ok: true });
  await env.ACCESOS.put("rl:" + mail, "1", { expirationTtl: 120 });
  const reg = await env.ACCESOS.get("email:" + mail, "json");
  if (vigente(reg)) await enviarCodigo(env, reg);
  return json({ ok: true }); // misma respuesta exista o no, para no revelar quién está suscripto
}

/* ---------- GET /api/estado ---------- */
function estado(env) {
  return json({
    kv: !!env.ACCESOS,
    mp_access_token: !!env.MP_ACCESS_TOKEN,
    mp_webhook_secret: !!env.MP_WEBHOOK_SECRET,
    resend_api_key: !!env.RESEND_API_KEY,
    from_email: env.FROM_EMAIL || "(usa el valor por defecto)",
    site_url: sitio(env),
    precio_ars: Number(env.PRECIO_ARS || 4935),
  });
}

export async function onRequest({ request, env, params }) {
  const ruta = Array.isArray(params.ruta) ? params.ruta.join("/") : params.ruta || "";
  const m = request.method;
  try {
    if (ruta === "estado" && m === "GET") return estado(env);
    if (!env.ACCESOS) return json({ error: "falta_kv" }, 500);
    if (ruta === "suscribir" && m === "POST") return await suscribir(request, env);
    if (ruta === "mp-webhook" && m === "POST") return await webhook(request, env);
    if (ruta === "validar" && m === "POST") return await validar(request, env);
    if (ruta === "reenviar" && m === "POST") return await reenviar(request, env);
    return json({ error: "no_encontrado" }, 404);
  } catch (e) {
    console.log("error", ruta, String(e && e.message ? e.message : e));
    return json({ error: "error_interno" }, 500);
  }
}
