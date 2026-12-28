import React, { useState, useMemo, useEffect, useId, createContext, useContext } from "react";
import { ExternalLink, ArrowRight, Plus, Minus, Camera, FileText, Lock } from "lucide-react";

/* Paleta: azul institucional (#004884), blanco frío, tendón y violeta de marcador para las medidas */
const C = {
  page: "#F2F6FA",
  paper: "#FFFFFF",
  drape: "#E6EEF7",
  line: "#DAE4EF",
  lineDeep: "#BCCDE0",
  ink: "#0B2239",
  inkSoft: "#4A6078",
  green: "#004884",
  greenDeep: "#00315C",
  tendon: "#EADBBB",
  tendonLight: "#F6EBD3",
  tendonShade: "#CDB88B",
  bone: "#F4EDDC",
  boneShade: "#D6C79F",
  violet: "#5B3E9C",
  violetSoft: "#E3EEF9",
  suture: "#2F6DB5",
  steel: "#A9B8C6",
  steelDark: "#6B7F93",
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&family=Inter:wght@400;500;600&display=swap');

.gi-app { min-height: 100vh; background: ${C.page}; color: ${C.ink}; font-family: 'Inter', system-ui, sans-serif; font-size: 16px; line-height: 1.55; }
.gi-app * { box-sizing: border-box; }
.gi-app button { font-family: inherit; cursor: pointer; }
.gi-app :focus-visible { outline: 2px solid #1E7FD8; outline-offset: 2px; }
.gi-display { font-family: 'Manrope', sans-serif; letter-spacing: -0.015em; }

.gi-header { box-shadow: 0 1px 0 rgba(0,49,92,.04); position: sticky; top: 0; z-index: 20; background: rgba(255,255,255,0.94); backdrop-filter: blur(8px); border-bottom: 1px solid ${C.line}; }
.gi-header-in { max-width: 1120px; margin: 0 auto; padding: 10px 20px; display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }
.gi-brand { display: flex; align-items: center; gap: 10px; background: none; border: 0; padding: 0; color: ${C.ink}; }
.gi-brand-name { font-family: 'Manrope', sans-serif; font-weight: 800; font-size: 1.15rem; letter-spacing: -0.02em; }
.gi-brand-ortho { color: ${C.green}; font-weight: 700; }
.gi-brand-tag { font-size: 0.8rem; font-weight: 600; color: ${C.inkSoft}; padding-left: 10px; border-left: 1px solid ${C.line}; }
.gi-nav { display: flex; gap: 4px; margin-left: auto; overflow-x: auto; max-width: 100%; scrollbar-width: none; }
.gi-nav::-webkit-scrollbar { display: none; }
.gi-nav button { background: none; border: 0; padding: 8px 14px; border-radius: 999px; font-size: 0.93rem; font-weight: 500; color: ${C.inkSoft}; white-space: nowrap; }
.gi-nav button:hover { background: ${C.drape}; color: ${C.ink}; }
.gi-nav button[aria-current="page"] { background: ${C.green}; color: #fff; font-weight: 600; }
@media (max-width: 640px) { .gi-brand-tag { display: none; } .gi-nav { margin-left: 0; width: 100%; justify-content: space-between; } .gi-nav button { padding: 8px 9px; font-size: 0.86rem; } .gi-header-in { gap: 6px; } }

.gi-main { max-width: 1120px; margin: 0 auto; padding: 28px 20px 72px; }

.gi-hero { display: grid; gap: 28px; align-items: center; grid-template-columns: 1fr; }
@media (min-width: 920px) { .gi-hero { grid-template-columns: 0.92fr 1.08fr; gap: 44px; } }
.gi-h1 { font-family: 'Manrope', sans-serif; font-weight: 800; font-size: clamp(2.3rem, 5.2vw, 3.7rem); line-height: 1.02; letter-spacing: -0.03em; margin: 0; }
.gi-lead { color: ${C.inkSoft}; font-size: 1.1rem; max-width: 46ch; margin: 18px 0 0; }
.gi-cta { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 26px; }
.gi-btn { display: inline-flex; align-items: center; gap: 8px; border-radius: 999px; padding: 12px 18px; font-weight: 600; font-size: 0.97rem; border: 1.5px solid ${C.green}; }
.gi-btn-primary { background: ${C.green}; color: #fff; }
.gi-btn-primary:hover { background: ${C.greenDeep}; }
.gi-btn-ghost { background: transparent; color: ${C.green}; }
.gi-btn-ghost:hover { background: ${C.drape}; }
.gi-hero-plate { width: 100%; height: auto; display: block; border-radius: 22px; border: 1px solid ${C.lineDeep}; }
.gi-graft { animation: gi-in 1.1s cubic-bezier(.2,.7,.2,1) both; }
@keyframes gi-in { from { transform: translate(-34px,-22px); opacity: 0; } to { transform: none; opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .gi-graft { animation: none; } }


.gi-hero { background: linear-gradient(135deg, #004884 0%, #00315C 100%); color: #fff; border-radius: 26px; padding: 30px 24px; }
@media (min-width: 920px) { .gi-hero { padding: 52px 52px; } }
.gi-hero .gi-h1 { color: #fff; }
.gi-hero .gi-lead { color: rgba(255,255,255,.84); }
.gi-hero .gi-btn { border-color: #fff; }
.gi-hero .gi-btn-primary { background: #fff; color: #004884; }
.gi-hero .gi-btn-primary:hover { background: #E3EEF9; }
.gi-hero .gi-btn-ghost { color: #fff; }
.gi-hero .gi-btn-ghost:hover { background: rgba(255,255,255,.12); }
.gi-hero .gi-hero-plate { border: 0; box-shadow: 0 18px 40px rgba(0,20,45,.35); }
.gi-card, .gi-card-btn, .gi-panel, .gi-impl, .gi-paper { box-shadow: 0 1px 2px rgba(0,49,92,.06), 0 6px 18px rgba(0,49,92,.04); }
.gi-card-btn:hover { box-shadow: 0 2px 4px rgba(0,49,92,.08), 0 12px 28px rgba(0,49,92,.10); }
.gi-section { margin-top: 56px; }
.gi-h2 { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: clamp(1.5rem, 3vw, 2rem); letter-spacing: -0.02em; margin: 0; }
.gi-sub { color: ${C.inkSoft}; margin: 6px 0 0; max-width: 60ch; }

.gi-grid { display: grid; gap: 16px; margin-top: 22px; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); }
.gi-card { background: ${C.paper}; border: 1px solid ${C.line}; border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; text-align: left; }
.gi-card-btn { background: ${C.paper}; border: 1px solid ${C.line}; border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; text-align: left; padding: 0; color: inherit; transition: border-color .15s; }
.gi-card-btn:hover { border-color: ${C.green}; }
.gi-plate, .gi-implant { display: block; width: 100%; height: auto; }
.gi-card-body { padding: 16px 18px 18px; }
.gi-card-title { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: 1.12rem; line-height: 1.25; letter-spacing: -0.01em; margin: 0; }
.gi-card-text { color: ${C.inkSoft}; font-size: 0.93rem; margin: 6px 0 0; }

.gi-chip { display: inline-block; border-radius: 999px; padding: 4px 11px; font-size: 0.8rem; font-weight: 600; background: ${C.violetSoft}; color: ${C.violet}; }
.gi-chip-plain { background: ${C.drape}; color: ${C.inkSoft}; font-weight: 500; }
.gi-filters { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
.gi-filter { border-radius: 999px; padding: 7px 14px; font-size: 0.87rem; font-weight: 500; border: 1px solid ${C.line}; background: ${C.paper}; color: ${C.inkSoft}; }
.gi-filter:hover { border-color: ${C.green}; color: ${C.ink}; }
.gi-filter[aria-pressed="true"] { background: ${C.green}; border-color: ${C.green}; color: #fff; }

.gi-open { grid-column: 1 / -1; }
.gi-open-in { display: grid; grid-template-columns: 1fr; }
.gi-open-left { padding: 14px; display: grid; gap: 14px; align-content: start; }
.gi-open-left .gi-plate { border-radius: 12px; }
.gi-grid-4 { grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
@media (min-width: 820px) { .gi-open-in { grid-template-columns: 0.9fr 1.1fr; } .gi-open-left { padding: 14px; display: grid; gap: 14px; align-content: start; } .gi-open-left .gi-plate { border-radius: 12px; } }
.gi-steps { list-style: none; counter-reset: s; padding: 0; margin: 14px 0 0; display: grid; gap: 10px; }
.gi-steps li { counter-increment: s; display: grid; grid-template-columns: 30px 1fr; gap: 12px; font-size: 0.97rem; }
.gi-steps li::before { content: counter(s); width: 28px; height: 28px; border-radius: 50%; background: ${C.violetSoft}; color: ${C.violet}; font-weight: 700; display: grid; place-items: center; font-size: 0.85rem; }
.gi-video { margin-top: 12px; font-size: 0.93rem; display: flex; flex-direction: column; gap: 2px; }
.gi-video a { color: ${C.green}; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; }
.gi-video span { color: ${C.ink}; opacity: .7; font-size: 0.85rem; }
.gi-tip { margin-top: 16px; padding: 12px 14px; border-radius: 12px; background: ${C.tendonLight}; border: 1px solid ${C.tendon}; font-size: 0.93rem; }

.gi-calc { display: grid; gap: 22px; margin-top: 22px; grid-template-columns: 1fr; }
@media (min-width: 860px) { .gi-calc { grid-template-columns: 1fr 1fr; } }
.gi-panel { background: ${C.paper}; border: 1px solid ${C.line}; border-radius: 16px; padding: 22px; }
.gi-label { font-weight: 600; font-size: 0.95rem; display: flex; justify-content: space-between; }
.gi-range { width: 100%; margin: 10px 0 22px; accent-color: ${C.green}; }
.gi-row { display: flex; justify-content: space-between; align-items: baseline; padding: 10px 0; border-bottom: 1px solid ${C.line}; gap: 12px; }
.gi-row b { font-family: 'Manrope', sans-serif; font-size: 1.1rem; }
.gi-row-main b { font-size: 1.9rem; color: ${C.violet}; }
.gi-note { margin-top: 18px; font-size: 0.88rem; color: ${C.inkSoft}; }

.gi-impl { display: grid; grid-template-columns: 132px 1fr; gap: 16px; padding: 16px; background: ${C.paper}; border: 1px solid ${C.line}; border-radius: 16px; }
.gi-impl-cols { display: grid; gap: 10px; margin-top: 12px; grid-template-columns: 1fr; }
@media (min-width: 1000px) { .gi-impl-cols { grid-template-columns: 1fr 1fr; } }
.gi-pro { border-left: 3px solid ${C.green}; padding-left: 10px; font-size: 0.92rem; }
.gi-con { border-left: 3px solid ${C.violet}; padding-left: 10px; font-size: 0.92rem; }
.gi-mini { display: block; font-size: 0.76rem; font-weight: 700; color: ${C.inkSoft}; margin-bottom: 2px; }

.gi-papers { display: grid; gap: 14px; margin-top: 22px; }
.gi-paper { background: ${C.paper}; border: 1px solid ${C.line}; border-left: 4px solid ${C.line}; border-radius: 14px; padding: 18px 20px; }
.gi-paper-new { border-left-color: ${C.violet}; }
.gi-paper h3 { font-family: 'Manrope', sans-serif; font-weight: 600; font-size: 1.08rem; line-height: 1.3; margin: 0; letter-spacing: -0.01em; }
.gi-meta { color: ${C.green}; font-weight: 600; font-size: 0.86rem; margin-top: 6px; }
.gi-link { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; font-size: 0.9rem; color: ${C.green}; text-decoration: none; margin-top: 12px; }
.gi-link:hover { text-decoration: underline; }
.gi-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }

.gi-latest { display: grid; gap: 12px; margin-top: 20px; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }

.gi-tabs { display: inline-flex; gap: 4px; padding: 4px; background: ${C.drape}; border-radius: 12px; }
.gi-tab { border: 0; background: transparent; color: ${C.inkSoft}; font-weight: 600; font-size: 0.88rem; padding: 7px 14px; border-radius: 9px; }
.gi-tab[aria-pressed="true"] { background: ${C.paper}; color: ${C.ink}; box-shadow: 0 0 0 1px ${C.lineDeep}; }
.gi-photo { margin: 0; }
.gi-photo-frame { display: grid; place-items: center; background: ${C.drape}; border: 1px solid ${C.line}; border-radius: 12px; overflow: hidden; }
.gi-photo-frame img { display: block; width: 100%; height: auto; max-height: 520px; object-fit: contain; }
.gi-photo-cap { font-size: 0.88rem; color: ${C.inkSoft}; margin-top: 8px; }
.gi-thumbs { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
.gi-thumb { padding: 0; border: 2px solid transparent; border-radius: 10px; overflow: hidden; width: 58px; height: 58px; background: ${C.drape}; }
.gi-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.gi-thumb[aria-current="true"] { border-color: ${C.violet}; }
.gi-more { margin-top: 14px; border: 1px solid ${C.line}; border-radius: 12px; background: ${C.paper}; }
.gi-more summary { cursor: pointer; padding: 10px 14px; font-weight: 600; font-size: 0.9rem; color: ${C.green}; }
.gi-more .gi-plate { border-radius: 0 0 12px 12px; }
.gi-photo-badge { display: inline-flex; align-items: center; gap: 5px; font-size: 0.8rem; font-weight: 600; color: ${C.inkSoft}; }

.gi-author { max-width: 1120px; margin: 0 auto; padding: 22px 20px 44px; border-top: 1px solid ${C.lineDeep}; display: flex; align-items: center; gap: 18px; flex-wrap: wrap; color: ${C.inkSoft}; font-size: 0.88rem; }
.gi-author img { height: 38px; width: auto; display: block; }
.gi-author p { margin: 0; max-width: 52ch; }
/* acentos azules (van al final para ganar a las reglas anteriores) */
.gi-link { color: ${C.green}; }
.gi-paper-new { border-left-color: ${C.green}; }
.gi-con { border-left-color: #1E7FD8; }
.gi-row-main b { color: ${C.green}; }
.gi-steps li::before { color: ${C.green}; }
.gi-chip:not(.gi-chip-plain) { color: ${C.green}; }


.gi-foot { margin-top: 64px; padding-top: 22px; border-top: 1px solid ${C.lineDeep}; color: ${C.inkSoft}; font-size: 0.88rem; max-width: 70ch; }

/* barra superior, categorías, novedades y pie (estilo corporativo) */
.gi-util { background: #E9EFF6; border-bottom: 1px solid ${C.line}; font-size: 0.8rem; color: ${C.inkSoft}; }
.gi-util-in { max-width: 1120px; margin: 0 auto; padding: 7px 20px; display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.gi-cats { display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; margin-top: 34px; }
.gi-cat { background: none; border: 0; padding: 0; text-align: center; color: ${C.ink}; font-weight: 600; font-size: 0.95rem; }
.gi-cat-img { aspect-ratio: 16 / 10; border-radius: 14px; overflow: hidden; border: 1px solid ${C.line}; background: ${C.drape}; transition: transform .2s, box-shadow .2s; }
.gi-cat-img svg { width: 100%; height: 100%; display: block; }
.gi-cat:hover .gi-cat-img { transform: translateY(-3px); box-shadow: 0 12px 26px rgba(0,49,92,.16); border-color: ${C.green}; }
.gi-cat span { display: block; margin-top: 10px; }
@media (max-width: 420px) { .gi-nav button { padding: 8px 6px; font-size: 0.8rem; } }
@media (max-width: 820px) { .gi-cats { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; gap: 12px; padding-bottom: 6px; } .gi-cat { flex: 0 0 62%; scroll-snap-align: start; } }
@media (prefers-reduced-motion: reduce) { .gi-cat-img { transition: none; } .gi-cat:hover .gi-cat-img { transform: none; } }
.gi-news { list-style: none; margin: 20px 0 0; padding: 0; border-top: 1px solid ${C.line}; }
.gi-news li { display: grid; grid-template-columns: 44px 1fr; gap: 16px; padding: 16px 0; border-bottom: 1px solid ${C.line}; align-items: start; }
.gi-news-ico { width: 44px; height: 44px; border-radius: 50%; background: ${C.green}; color: #fff; display: grid; place-items: center; }
.gi-news-title { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: 1.05rem; line-height: 1.3; color: ${C.ink}; text-decoration: none; }
.gi-news-title:hover { color: ${C.green}; text-decoration: underline; }
.gi-footer { background: #0B2239; color: #C9D8E8; margin-top: 56px; }
.gi-footer-in { max-width: 1120px; margin: 0 auto; padding: 40px 20px 34px; display: grid; gap: 32px; grid-template-columns: 1.3fr 0.8fr 1.2fr; }
@media (max-width: 820px) { .gi-footer-in { grid-template-columns: 1fr; } }
.gi-footer h4 { margin: 0 0 10px; font-family: 'Manrope', sans-serif; font-size: 0.95rem; color: #fff; }
.gi-footer p { margin: 0; font-size: 0.88rem; max-width: 46ch; }
.gi-footer-logo { background: #fff; border-radius: 12px; padding: 10px 14px; display: inline-block; margin-bottom: 14px; }
.gi-footer-logo img { height: 34px; width: auto; display: block; }
.gi-footer nav { display: grid; gap: 6px; justify-items: start; }
.gi-footer nav button { background: none; border: 0; padding: 2px 0; color: #C9D8E8; font-size: 0.92rem; text-align: left; }
.gi-footer nav button:hover { color: #fff; text-decoration: underline; }

/* medidor de la portada: los injertos entran en los orificios */
@keyframes gi-slide { 0%, 8% { transform: translate(var(--dx), var(--dy)); animation-timing-function: cubic-bezier(.4,0,.2,1); } 42%, 70% { transform: translate(0, 0); animation-timing-function: cubic-bezier(.4,0,.2,1); } 96%, 100% { transform: translate(var(--dx), var(--dy)); } }
.gi-slide { animation: gi-slide 8s infinite both; }
.gi-slide-b { animation-delay: .5s; }
@media (prefers-reduced-motion: reduce) { .gi-slide { animation: none; } }
/* LCP: variantes de fijación y comparación */
.gi-var { margin-top: 22px; padding-top: 18px; border-top: 1px solid ${C.line}; }
.gi-var-title { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: 1.05rem; margin: 0 0 10px; }
.gi-var .gi-plate { border-radius: 12px; margin-top: 12px; }
.gi-var .gi-card-text { margin-top: 12px; }
.gi-var .gi-impl-cols { grid-template-columns: 1fr; }
.gi-cmp { margin-top: 22px; }
.gi-cmp-row { display: grid; grid-template-columns: 1.1fr 1.4fr 1.4fr; gap: 14px; padding: 10px 0; border-bottom: 1px solid ${C.line}; font-size: 0.93rem; align-items: start; }
.gi-cmp-row b { font-weight: 600; color: ${C.ink}; }
.gi-cmp-head { font-family: 'Manrope', sans-serif; font-weight: 800; color: ${C.green}; border-bottom: 2px solid ${C.green}; }
@media (max-width: 700px) { .gi-cmp-row { grid-template-columns: 1fr 1fr; } .gi-cmp-row > b { grid-column: 1 / -1; } .gi-cmp-head > :first-child { display: none; } }
/* capítulo de tenodesis posterolateral */
.gi-plt { margin-top: 36px; padding: 24px 22px; scroll-margin-top: 90px; }
.gi-plt p { margin: 8px 0 0; max-width: 72ch; }
.gi-plt-h3 { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: 1.08rem; margin: 22px 0 0; }
.gi-plt-list { list-style: disc; margin: 10px 0 0; padding-left: 20px; max-width: 74ch; display: grid; gap: 6px; }
.gi-plt-charts { display: grid; gap: 24px; margin-top: 14px; grid-template-columns: 1fr; }
@media (min-width: 980px) { .gi-plt-charts { grid-template-columns: 1fr 1fr; } }
.gi-plt-fig { margin: 0; }
.gi-plt-cap { font-weight: 700; font-size: 0.95rem; margin-bottom: 8px; }
.gi-plt-row { display: grid; grid-template-columns: minmax(130px, 38%) 1fr; gap: 10px; align-items: center; padding: 4px 0; }
.gi-plt-name { font-size: 0.85rem; line-height: 1.25; color: ${C.ink}; }
.gi-plt-track { position: relative; height: 22px; display: block; }
.gi-plt-bar { position: absolute; left: 0; top: 3px; height: 16px; border-radius: 0 4px 4px 0; display: block; }
.gi-plt-ctl { background: #8A97A6; }
.gi-plt-les { background: #B3562F; }
.gi-plt-rec { background: #5B93D0; }
.gi-plt-plt { background: ${C.green}; }
.gi-plt-ref { position: absolute; top: 0; bottom: 0; border-left: 1.5px dashed ${C.ink}; opacity: .55; }
.gi-plt-val { position: absolute; top: 2px; font-size: 0.8rem; font-weight: 700; color: ${C.ink}; white-space: nowrap; }
.gi-plt-leg { display: flex; flex-wrap: wrap; gap: 8px 18px; margin-top: 12px; font-size: 0.85rem; color: ${C.inkSoft}; }
.gi-plt-sw { display: inline-block; width: 12px; height: 12px; border-radius: 3px; margin-right: 6px; vertical-align: -1px; }
.gi-plt-tablewrap { overflow-x: auto; padding: 0 14px; }
.gi-plt-table { border-collapse: collapse; width: 100%; min-width: 640px; font-size: 0.86rem; margin-bottom: 4px; }
.gi-plt-table th, .gi-plt-table td { text-align: left; padding: 7px 8px; border-bottom: 1px solid ${C.line}; vertical-align: top; }
.gi-plt-table thead th { color: ${C.green}; font-size: 0.8rem; border-bottom: 2px solid ${C.green}; }
.gi-plt-table tbody th { font-weight: 600; }

.gi-lock { margin-top: 16px; padding: 18px; border-radius: 14px; background: ${C.paper}; border: 1.5px dashed ${C.green}; }
.gi-lock-head { display: flex; gap: 12px; align-items: flex-start; }
.gi-lock-ico { flex: none; width: 38px; height: 38px; border-radius: 50%; background: ${C.green}; color: #fff; display: inline-flex; align-items: center; justify-content: center; }
.gi-lock-title { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: 1.05rem; margin: 0; }
.gi-lock-text { margin: 4px 0 0; color: ${C.inkSoft}; font-size: 0.93rem; }
.gi-lock-form { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 14px; }
.gi-lock-label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.gi-lock-input { flex: 1 1 180px; min-width: 0; padding: 11px 14px; border-radius: 999px; border: 1.5px solid ${C.line}; background: #fff; font: inherit; letter-spacing: .06em; text-transform: uppercase; }
.gi-lock-input:focus { outline: 2px solid ${C.green}; outline-offset: 1px; }
.gi-lock-err { margin: 10px 0 0; color: #A4262C; font-size: 0.9rem; font-weight: 600; }
.gi-lock-note { margin: 10px 0 0; color: ${C.inkSoft}; font-size: 0.88rem; }
.gi-lock-slim { margin: 0 0 16px; padding: 12px 14px; }
.gi-lock-slim .gi-lock-form { margin-top: 10px; }
.gi-chip-lock { background: ${C.green}; color: #fff !important; display: inline-flex; align-items: center; gap: 5px; }
.gi-suscribir { margin-top: 16px; padding-top: 14px; border-top: 1px solid ${C.line}; }
.gi-lock-ok { margin: 10px 0 0; color: #1B6B3A; font-size: 0.9rem; font-weight: 600; }
.gi-linkbtn { background: none; border: 0; padding: 0; color: ${C.green}; font: inherit; font-weight: 600; text-decoration: underline; cursor: pointer; }
.gi-linkbtn:disabled { opacity: .6; cursor: default; }
.gi-aviso { background: #E8F3EC; border-bottom: 1px solid #B9D8C4; color: #0B2239; }
.gi-aviso-in { max-width: 1180px; margin: 0 auto; padding: 12px 20px; display: flex; gap: 12px; align-items: flex-start; justify-content: space-between; font-size: 0.95rem; }
.gi-aviso button { background: none; border: 0; font-size: 1.2rem; line-height: 1; cursor: pointer; color: inherit; padding: 0 4px; }
.gi-legal { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-top: 14px; font-size: 0.88rem; }
.gi-legal a { color: #C9D8E8; }
.gi-legal a:hover { color: #fff; }
.gi-plan { margin-top: 18px; background: #fff; border: 1px solid #D5E1EC; border-radius: 16px; padding: 24px; max-width: 560px; box-shadow: 0 8px 24px rgba(0,49,92,.08); }
.gi-plan h3 { margin: 0; font-family: 'Manrope', sans-serif; font-size: 1.15rem; }
.gi-plan-precio { font-family: 'Manrope', sans-serif; font-weight: 800; font-size: 2.2rem; letter-spacing: -0.02em; margin: 8px 0 2px; color: #004884; }
.gi-plan-precio span { font-size: 1rem; font-weight: 600; color: #4A6078; }
.gi-plan ul { margin: 14px 0 0; padding-left: 20px; color: #0B2239; }
.gi-plan li { margin: 5px 0; }
.gi-plan-nota { margin: 14px 0 0; font-size: 0.88rem; color: #4A6078; }
.gi-footer-acc { margin-top: 8px; font-size: 0.85rem; }
.gi-footer-acc button { background: none; border: 0; padding: 0; color: inherit; text-decoration: underline; cursor: pointer; font: inherit; }
`;

/* ===== Acceso completo por código =====
   PAYWALL_ACTIVO = false  ->  todo abierto (estado actual).
   PAYWALL_ACTIVO = true   ->  las fichas que no están en GRATIS piden un código.
   PAGO_URL: link de pago (Mercado Pago, etc.). Vacío = se muestra "pedí tu código".
   CODIGOS: solo guarda la huella (SHA-256) de cada código y su fecha de vencimiento. */
const PAYWALL_ACTIVO = true;
const PAGO_URL = "https://mpago.la/1LLyQ4f";
const AUTO_COBRO = true; // true: suscripción con envío automático del código (usa /api). false: link de pago manual.
const LLAVE_SRV = "gi_acceso_srv";
const GRATIS = ["hth", "isq"];
const LLAVE_ACCESO = "gi_acceso";
const CODIGOS = [
  { h: "ef90bedac439cc1a90d5dc4f18c8e69bd69364e281336997b824f11b974f73ce", hasta: "2027-12-31" },
  { h: "b0b38fb32e22c8c48d950a9c290ffbf5d5488993271f6a954bcf42f28509d8ea", hasta: "2027-12-31" },
  { h: "35eb14df35bd5d01166fcf2fa59f150eaa24274384fc8852de153a354a42f9a5", hasta: "2027-12-31" },
  { h: "4bf97d4e5e7f228119bb855855d67d8b1a6fdf64cf29fc929a7678b41c851ef3", hasta: "2027-12-31" },
  { h: "29620751c198add746aa50da3ac4780b9c4c82cdd182b012a0889c822b9f2405", hasta: "2027-12-31" },
  { h: "60240d45ee0a19854301d79a095ad011e8dbcd64d837a734b6811a6dccd510c1", hasta: "2027-12-31" },
  { h: "b8f39da3d7e93cc5bfe774b3ee70c044f1d43a8c86ddc7d106f222b4d69357ed", hasta: "2027-12-31" },
  { h: "c4d47f06676c16970d6996703b383407761fd0c259d4888df7ebfd4a9ec0ec30", hasta: "2027-12-31" },
  { h: "69c216604c54a9c89881eb348bddbb43ff31483bf7c087c05c5688e0e4116728", hasta: "2027-12-31" },
  { h: "5f44d410750d3d56359a4ac59c8b5c0f0092d3bbb80f3d33e82fd57a6c8010f6", hasta: "2027-12-31" },
  { h: "c5f6d97b1cf7c99d08db2c2fa06f75fec84137f41fed6dc791a0a151499b0763", hasta: "2027-12-31" },
  { h: "549dca8181269052bb8cfe77061202d81f9ce5b85fc545e2f0af2dbf580d5a7f", hasta: "2027-12-31" },
  { h: "033ee4385d3b9fbf1271bec84a6324e6670c0fc1f6589a8f1131cda9705a7f74", hasta: "2027-12-31" },
  { h: "c6f7f9356883f1cb3986cbd86e1b6ea46219e4e94fb6cb56d3e49f28571a1704", hasta: "2027-12-31" },
  { h: "f36824eec399e1839a283478cfb7b81763fcbab1fcd2e2fbd2b3162ee8c27b4b", hasta: "2027-12-31" },
  { h: "eaec4df596df7c8f6087de5d07740da75f9ec98d472b32edc6b6b822000f8199", hasta: "2027-12-31" },
  { h: "caf04273ff193a8f98f1da5d3f555a9f4f0987330a38bbd4027a3275942bca76", hasta: "2027-12-31" },
  { h: "574d233a864be1c5a38281c4138eaeafa4b6d74161e1c598d121f8d25b5c46b1", hasta: "2027-12-31" },
  { h: "7024e8890f12075e020c60a0f0711c714e578974d74b562471a28544075a889d", hasta: "2027-12-31" },
  { h: "85930edb181b1e3dfdfc15a345db1b095e90b9b122a9dbb32c8a22a5ad520bd3", hasta: "2027-12-31" },
  { h: "9054914c3a287f0679ec37965a198f07056541121585264d7dbc2d77a082e796", hasta: "2027-12-31" },
  { h: "f2e9d7fce62d91ba47279186e77307ab2b3969545348320de4334b75fec1e0a3", hasta: "2027-12-31" },
  { h: "ef84a80dcba01eb9f5628660da841b62f9ec4cdad7bdcf44aab20ad403b86d95", hasta: "2027-12-31" },
  { h: "6a053bab4ca2a878af13a4fd991d431688a470be46b21d49caf87a57c89459cc", hasta: "2027-12-31" },
  { h: "4a6d67681bb6288d119556ee32c787858671af7507139a5d5300ebbea8b5689e", hasta: "2027-12-31" },
  { h: "e81f38bf168b7a27657f0dc3ba06cf5441cf666e7e17ed8946d25be94bc79e02", hasta: "2027-12-31" },
  { h: "3afea7fee575fae4cd737caac9474d356c6bd3715d088190a51d8f6f0fc810c2", hasta: "2027-12-31" },
  { h: "9368c7036dc54da3b2654dc7de3cb00bddd15b8ff2e95383bed3b7ecaddde9dd", hasta: "2027-12-31" },
  { h: "0de7567287bce96dea122110bd4e3ece71499246758c0d8aab911350136e4c1d", hasta: "2027-12-31" },
  { h: "e0818ee375e122be2fea86e925cea9b45d0ac33f4c7346ee470f147c0e238447", hasta: "2027-12-31" },
];

async function huella(txt) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(txt));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
const normalizarCodigo = (c) => c.toUpperCase().replace(/[^A-Z0-9]/g, "");
function codigoVigente(h) {
  const c = CODIGOS.find((x) => x.h === h);
  return !!c && new Date(c.hasta + "T23:59:59") >= new Date();
}

const AccesoCtx = createContext({ premium: true, vencido: false, desbloquear: async () => true, salir: () => {} });
const useAcceso = () => useContext(AccesoCtx);

async function consultarServidor(codigo) {
  const r = await fetch("/api/validar", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ codigo }) });
  const d = await r.json();
  return d && d.ok === true ? true : d && d.ok === false ? false : null;
}

function ProveedorAcceso({ children }) {
  const [h, setH] = useState(() => { try { return localStorage.getItem(LLAVE_ACCESO) || ""; } catch (e) { return ""; } });
  const [srv, setSrv] = useState(() => { try { return localStorage.getItem(LLAVE_SRV) || ""; } catch (e) { return ""; } });
  const [srvVencido, setSrvVencido] = useState(false);
  const vigente = !!h && codigoVigente(h);
  const premium = !PAYWALL_ACTIVO || vigente || !!srv;
  const vencido = PAYWALL_ACTIVO && ((!!h && !vigente) || srvVencido);

  // Si el código viene del servidor, se vuelve a consultar al abrir la web: así una cancelación se refleja.
  useEffect(() => {
    if (!PAYWALL_ACTIVO || !srv) return;
    let vivo = true;
    consultarServidor(srv).then((ok) => {
      if (vivo && ok === false) {
        try { localStorage.removeItem(LLAVE_SRV); } catch (e) {}
        setSrv(""); setSrvVencido(true);
      }
    }).catch(() => {});
    return () => { vivo = false; };
  }, []);

  const desbloquear = async (txt) => {
    const norm = normalizarCodigo(txt);
    try {
      const nh = await huella("graftia|" + norm);
      if (codigoVigente(nh)) {
        try { localStorage.setItem(LLAVE_ACCESO, nh); } catch (e) {}
        setH(nh);
        return true;
      }
    } catch (e) {}
    try {
      if (await consultarServidor(norm)) {
        try { localStorage.setItem(LLAVE_SRV, norm); } catch (e) {}
        setSrv(norm); setSrvVencido(false);
        return true;
      }
    } catch (e) {}
    return false;
  };
  const salir = () => {
    try { localStorage.removeItem(LLAVE_ACCESO); localStorage.removeItem(LLAVE_SRV); } catch (e) {}
    setH(""); setSrv(""); setSrvVencido(false);
  };
  return <AccesoCtx.Provider value={{ premium, vencido, desbloquear, salir }}>{children}</AccesoCtx.Provider>;
}

function Suscribir() {
  const id = useId();
  const [mail, setMail] = useState("");
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const emailOk = (m) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m);
  const post = async (ruta, email) => {
    const r = await fetch("/api/" + ruta, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email }) });
    return { status: r.status, datos: await r.json().catch(() => ({})) };
  };
  const ir = async (e) => {
    e.preventDefault();
    const m = mail.trim().toLowerCase();
    setMsg(""); setOk(false);
    if (!emailOk(m)) { setMsg("Escribí un email válido."); return; }
    setOcupado(true);
    try {
      const { status, datos } = await post("suscribir", m);
      if (status === 200 && datos.url) { window.location.href = datos.url; return; }
      if (status === 409) setMsg("Ese email ya tiene acceso. Usá “Ya me suscribí” para que te reenviemos el código.");
      else setMsg("No pudimos iniciar el pago. Probá de nuevo en unos minutos.");
    } catch (err) { setMsg("No hay conexión. Probá de nuevo."); }
    setOcupado(false);
  };
  const reenviar = async () => {
    const m = mail.trim().toLowerCase();
    setMsg(""); setOk(false);
    if (!emailOk(m)) { setMsg("Escribí el email con el que te suscribiste."); return; }
    setOcupado(true);
    try {
      const { status } = await post("reenviar", m);
      if (status === 200) { setOk(true); setMsg("Si ese email tiene una suscripción activa, te reenviamos el código. Revisá también la carpeta de spam."); }
      else setMsg("No pudimos reenviarlo. Probá de nuevo en unos minutos.");
    } catch (err) { setMsg("No hay conexión. Probá de nuevo."); }
    setOcupado(false);
  };
  return (
    <div className="gi-suscribir">
      <h4 className="gi-lock-title">¿Todavía no tenés código?</h4>
      <p className="gi-lock-text">Suscribite y lo recibís por email apenas se confirma el pago. En Mercado Pago, usá el mismo email que escribas acá.</p>
      <form className="gi-lock-form" onSubmit={ir}>
        <label htmlFor={id} className="gi-lock-label">Tu email</label>
        <input id={id} type="email" inputMode="email" className="gi-lock-input" style={{ textTransform: "none", letterSpacing: 0 }} value={mail} onChange={(e) => setMail(e.target.value)} autoComplete="email" placeholder="tu@email.com" />
        <button className="gi-btn gi-btn-primary" type="submit" disabled={ocupado}>{ocupado ? "Un momento…" : "Suscribirme"}</button>
      </form>
      {msg && <p role={ok ? "status" : "alert"} className={ok ? "gi-lock-ok" : "gi-lock-err"}>{msg}</p>}
      <p className="gi-lock-note">¿Ya te suscribiste y no te llegó? <button type="button" className="gi-linkbtn" onClick={reenviar} disabled={ocupado}>Reenviar mi código</button></p>
    </div>
  );
}

function PanelAcceso({ titulo = "Esta ficha es parte del acceso completo", detalle, compacto = false }) {
  const { desbloquear, vencido } = useAcceso();
  const id = useId();
  const [txt, setTxt] = useState("");
  const [err, setErr] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const enviar = async (e) => {
    e.preventDefault();
    if (!txt.trim()) { setErr("Escribí tu código de acceso."); return; }
    setErr(""); setOcupado(true);
    const ok = await desbloquear(txt);
    setOcupado(false);
    if (!ok) setErr("Ese código no es válido o ya venció. Revisalo y probá de nuevo.");
  };
  return (
    <div className={"gi-lock" + (compacto ? " gi-lock-slim" : "")} role="region" aria-label="Acceso completo">
      <div className="gi-lock-head">
        <span className="gi-lock-ico"><Lock size={compacto ? 16 : 20} aria-hidden="true" /></span>
        <div>
          <h3 className="gi-lock-title">{titulo}</h3>
          {!compacto && <p className="gi-lock-text">{detalle || "Pasos de armado, fotos, variantes de fijación, comparativas y capítulos. La calculadora, el comparador, los papers y las técnicas de hueso-tendón-hueso e isquiotibiales están abiertos."}</p>}
        </div>
      </div>
      <form className="gi-lock-form" onSubmit={enviar}>
        <label htmlFor={id} className="gi-lock-label">Código de acceso</label>
        <input id={id} className="gi-lock-input" value={txt} onChange={(e) => setTxt(e.target.value)} autoComplete="off" autoCapitalize="characters" spellCheck="false" placeholder="GRAF-XXXX-XXXX" />
        <button className="gi-btn gi-btn-primary" type="submit" disabled={ocupado}>{ocupado ? "Verificando…" : "Desbloquear"}</button>
      </form>
      {err && <p role="alert" className="gi-lock-err">{err}</p>}
      {!err && vencido && <p className="gi-lock-err">Tu código anterior venció. Ingresá uno nuevo.</p>}
      {AUTO_COBRO
        ? (compacto
            ? <p className="gi-lock-note">¿Todavía no tenés código? Abrí una ficha con candado y suscribite.</p>
            : <Suscribir />)
        : (PAGO_URL
            ? <><a className="gi-btn gi-btn-ghost" style={{ marginTop: 10 }} href={PAGO_URL} target="_blank" rel="noopener noreferrer">Conseguir acceso <ExternalLink size={15} aria-hidden="true" /></a>
                <p className="gi-lock-note">Después de suscribirte, te enviamos tu código al email con el que pagaste.</p></>
            : <p className="gi-lock-note">¿Todavía no tenés código? Pedilo por mensaje directo.</p>)}
    </div>
  );
}

const LIGAMENTOS = [
  { id: "todos", label: "Todos" },
  { id: "lca", label: "LCA" },
  { id: "lcp", label: "LCP" },
  { id: "lci", label: "Colateral interno" },
  { id: "lce", label: "Colateral externo" },
  { id: "otras", label: "Otras aumentaciones" },
];


const GRAFTS = [
  {
    id: "hth",
    ligamentos: ["lca", "lcp"],
    nombre: "Hueso-Tendón-Hueso (HTH / BTB)",
    diametro: "9–10 mm",
    resumen: "Injerto autólogo del tercio central del tendón rotuliano con dos tacos óseos. Uso principal: LCA, también en LCP.",
    pasos: [
      "Medir el tercio central del tendón rotuliano: si el ancho total es <30 mm, tomar un tercio de ese ancho; si supera 30 mm, tomar 10 mm fijos (evidencia 2025-2026).",
      "Tallar los tacos óseos trapezoidales, 25 mm de largo x 9-10 mm de ancho, con sierra oscilante a ~45-70° según el lado (patelar/tibial).",
      "Preservar el paratendón para reparar el sitio donante al cierre — se asocia a menor dolor anterior de rodilla al arrodillarse.",
      "Verificar el diámetro final con bloque calibrador de 10 mm antes de pasar a la mesa de preparación.",
    ],
    tip: "Variante BTA (bone-tendon-autograft, sin taco patelar): si el constructo mide ≥70 mm de longitud total, se puede omitir el taco óseo patelar y usar solo electrocauterio en el polo inferior — reduce el riesgo de fractura patelar perioperatoria. Cuando el tendón entre tacos óseos es largo, la literatura describe reforzar la fijación distal con un anclaje SwivelLock de 4.75 mm (o tornillo interferencial retrógrado si el tendón supera ~55 mm) para asegurar mejor interferencia y ligamentización posterior. Alternativa reciente (técnica 'BPTB-plus', 2024): en vez de reforzar la fijación, se aumenta el propio injerto sumando un gracilis autólogo o contralateral, abordando la variabilidad de espesor del BTB en vez de la longitud. Criterio del equipo quirúrgico: cuando hay más de 4 cm de tendón entre los tacos óseos se realiza aumentación, que consiste en colocar un fragmento de hueso sobre el tendón para que el tornillo de interferencia comprima hueso y no tendón. El fragmento se obtiene de la esponjosa sobrante al dar forma al taco óseo y se modela hasta lograr el diámetro deseado.",
  },
  {
    id: "sherman-rp",
    ligamentos: ["lca"],
    nombre: "Preservación de remanente (Sherman I / II) con isquiotibiales",
    diametro: "según preparación estándar de isquiotibiales (8–9 mm)",
    resumen: "Técnica que conserva el remanente tibial del LCA nativo al pasar el injerto, en vez de desbridarlo por completo — busca preservar mecanorreceptores y favorecer revascularización.",
    pasos: [
      "Clasificar el remanente según Sherman (tipo I: remanente funcional largo: tipo II: remanente corto/parcial) antes de definir el abordaje.",
      "En Sherman I, reinsertar el fascículo posterolateral nativo y aumentar con injerto de isquiotibiales para restaurar la huella femoral completa.",
      "Posicionar el túnel tibial dentro de los límites del remanente nativo, avanzando el escariador con cuidado para no lesionarlo.",
      "Pasar el injerto a través del remanente tibial compactándolo (técnica 'belt-buckle' o equivalente) y fijar según el sistema elegido.",
    ],
    tip: "Evidencia de seguimiento a 10 años (2025) muestra mejor supervivencia del injerto y estabilidad rotacional con preservación de remanente, sin diferencias significativas en resultados reportados por el paciente. Para la aumentación, isquiotibiales es la preferencia — según el remanente disponible, puede alcanzar con semitendinoso o gracilis (recto interno) solo, sin necesidad de ambos.",
  },
  {
    id: "isq",
    ligamentos: ["lca", "lcp", "lci", "lce"],
    nombre: "Isquiotibiales (Semitendinoso + Gracilis)",
    diametro: "8–9 mm",
    resumen: "Injerto de 4 fascículos, el más versátil: LCA, LCP, y también fuente de injerto libre para aumentación de colaterales.",
    pasos: [
      "Extraer semitendinoso y gracilis con stripper, preservando longitud útil ≥ 24 cm.",
      "Limpiar tejido muscular residual antes de plegar los fascículos.",
      "Plegar en cuatro fascículos y suturar extremos con técnica whipstitch (Krackow o similar).",
      "Tensionar en mesa de preparación 10–15 min antes de la fijación definitiva.",
    ],
    tip: "Si el diámetro combinado no alcanza 8 mm, considerar agregar una hebra de refuerzo o pasar a injerto cuádruple reforzado.",
  },
  {
    id: "cuad",
    ligamentos: ["lca", "lcp"],
    nombre: "Tendón Cuadricipital",
    diametro: "9–10 mm",
    resumen: "Injerto con o sin pastilla ósea, cada vez más usado por su grosor y baja morbilidad. Uso principal en LCA, también en LCP.",
    pasos: [
      "Definir espesor de toma (habitualmente 8–10 mm de ancho, 6–7 mm de profundidad).",
      "Decidir si se incluye pastilla ósea patelar según técnica de fijación planificada.",
      "Suturar el extremo libre con whipstitch para fijación por suspensión.",
      "Confirmar diámetro cilíndrico con bloque calibrador tras el modelado.",
    ],
    tip: "El injerto sin pastilla ósea permite fijación por suspensión en ambos túneles, útil en revisiones.",
  },
  {
    id: "alo",
    ligamentos: ["lca", "lcp", "lce", "otras"],
    nombre: "Aloinjerto (Tendón de Aquiles / Tibial posterior / Peroneo largo)",
    diametro: "según banco de tejidos",
    resumen: "Tejido de banco, útil en revisiones, cirugías multiligamentarias y reconstrucción de esquina posterolateral (colateral externo).",
    pasos: [
      "Verificar cadena de frío y documentación del banco de tejidos al recibir el injerto.",
      "Rehidratar según protocolo del banco antes de manipular.",
      "Recalibrar diámetro en mesa: el tejido de banco puede variar respecto a lo declarado.",
      "Suturar extremos y ajustar longitud a la técnica de fijación elegida.",
    ],
    tip: "Siempre recalibrar en mesa — el diámetro declarado por el banco es orientativo, no definitivo.",
  },
  {
    id: "lci-aum",
    ligamentos: ["lci"],
    nombre: "Reparación primaria + aumentación (Colateral interno / LCM)",
    diametro: "según técnica",
    resumen: "En lesiones grado III o crónicas, reparación primaria del ligamento reforzada con injerto de isquiotibiales o gracilis.",
    pasos: [
      "Evaluar si la lesión es reparable en agudo o requiere aumentación por cronicidad.",
      "Si se aumenta, preparar el injerto (gracilis o semitendinoso) con whipstitch en ambos extremos.",
      "Fijar el injerto siguiendo el trayecto anatómico del ligamento colateral medial.",
      "Verificar estabilidad en valgo a 0° y 30° de flexión tras la fijación.",
    ],
    tip: "La reparación primaria aislada suele bastar en lesiones agudas aisladas; la aumentación se reserva para lesiones crónicas o combinadas.",
  },
  {
    id: "lce-recon",
    ligamentos: ["lce"],
    nombre: "Reconstrucción de esquina posterolateral (Colateral externo / LCL)",
    diametro: "FCL ~9 mm · popliteofibular ~7 mm (según técnica LaPrade con aloinjerto)",
    resumen: "Técnica anatómica LaPrade: reconstruye los 3 estabilizadores (LCL, poplíteo, poplíteo-peroneo), considerada el estándar actual. Alternativa con autoinjerto de peroneo largo en Y cuando no hay aloinjerto disponible.",
    pasos: [
      "Confirmar los 3 componentes a reconstruir: ligamento colateral fibular (FCL), tendón poplíteo y ligamento poplíteo-peroneo.",
      "Con aloinjerto de Aquiles: tallar segmento de 9 mm de diámetro para el FCL y 7 mm para el poplíteo-peroneo.",
      "Con autoinjerto (cuando no hay banco de tejidos): usar peroneo largo en constructo en Y — requiere ≥250 mm de longitud total, o isquiotibiales con injerto doble.",
      "Confirmar isometría del injerto en arco de movilidad antes de la fijación definitiva.",
      "Verificar estabilidad en varo y rotación externa tras la fijación.",
    ],
    tip: "El posicionamiento del túnel femoral es el punto más sensible a errores — la referencia anatómica del epicóndilo lateral y el surco poplíteo debe confirmarse antes de perforar. Criterio del equipo quirúrgico: en cirugías multiligamentarias se prefiere la Larson modificada con isquiotibiales y se reserva el aloinjerto, cuando se tiene acceso, para LCA y LCP. Es un criterio según experiencia, que se revisa a medida que cambia la evidencia.",
  },
  {
    id: "lcp-sb",
    ligamentos: ["lcp"],
    destacado: true,
    haz: 1,
    nombre: "LCP monobanda (banda simple)",
    diametro: "8–9 mm · largo según la fijación",
    resumen: "Reconstruye solo la banda anterolateral (la más grande) con un injerto, un túnel femoral y uno tibial. Es la reconstrucción de LCP que más se realiza. Se puede fijar con botón en el fémur y tornillo en la tibia, o con doble botón all-inside: la fijación define el largo de injerto que necesitás y el tipo de túnel.",
    pasos: [
      "Elegir el injerto según la fijación: tendón puro (isquiotibiales, recto anterior, cuádriceps sin taco óseo, aloinjerto de tibial anterior o de Aquiles) o con taco óseo. El largo total se calcula para cada fijación (ver las variantes, más abajo).",
      "Armar el injerto y calibrarlo: 8 mm como mínimo y mejor 9 mm. Marcar con lápiz dermográfico la profundidad de entrada en el fémur y en la tibia.",
      "Medir el largo: el LCP mide unos 32–38 mm dentro de la articulación y sus túneles son más largos que los de LCA. Largo total = tramo intraarticular + injerto dentro del túnel femoral + injerto dentro del túnel tibial + margen para tensar.",
      "Túnel tibial: guía de LCP desde la cara anteromedial de la tibia hasta la huella tibial del ligamento, con control artroscópico por el portal posteromedial y fluoroscopía de perfil a 90° de flexión. En la técnica anatómica de doble banda se describe a 7 mm por delante del reborde posterior \"copa de champagne\".",
      "Túnel femoral de afuera hacia adentro, en la pared lateral del cóndilo femoral medial, centrado en la huella de la banda anterolateral y cerca del borde del cartílago (una técnica all-inside lo ubica a 8 mm de ese borde).",
      "Pasar el injerto en retrógrado por la tibia y llevarlo al fémur con el hilo guía por el portal anteromedial. Fijar primero el fémur.",
      "Fijar la tibia con la rodilla a 90° de flexión, cajón anterior aplicado y rotación neutra del pie, después de ciclar el injerto.",
      "Controlar con la prueba de cajón posterior y con fluoroscopía de frente y de perfil.",
    ],
    variantes: [
      {
        fix: "boton-tornillo",
        nombre: "Botón + tornillo",
        intro: "Botón cortical autoajustable en el fémur y tornillo de interferencia en la tibia. Túnel completo en los dos huesos y tendón puro plegado sobre el lazo del botón.",
        pasos: [
          "Preparar el extremo femoral plegando el injerto sobre el lazo ajustable del botón. El extremo tibial lleva suturas de tracción tipo whipstitch (Krackow o similar). Marcar la profundidad de entrada femoral.",
          "Medir el túnel femoral con el medidor de profundidad y regular el lazo para que el injerto entre hasta su marca y el botón pueda voltearse sobre la cortical.",
          "Pasar el injerto en retrógrado por la tibia hasta el fémur, sacar el botón por el túnel y voltearlo sobre la cortical medial. Tirar de las suturas del lazo hasta que el injerto llegue a su marca y confirmar el volteo con tracción y fluoroscopía.",
          "En la tibia: rodilla a 90°, cajón anterior y rotación neutra. Ciclar el injerto, tensarlo con las suturas y colocar el tornillo de interferencia, del mismo diámetro que el túnel, por la entrada anterior del túnel.",
          "Cortar los cabos de sutura y cerrar por planos.",
        ],
        pro: "El botón fija en hueso cortical sin ocupar el túnel y se puede ajustar después de colocado. El tornillo rellena el túnel tibial, que es largo, y se coloca con la tensión elegida.",
        con: "Túneles completos en fémur y tibia: más hueso perforado. Efecto bungee por elongación del lazo. Un tornillo mal elegido puede lesionar un tendón puro: usar guía y diámetro adecuado.",
        mesa: "Injerto armado y calibrado, botón de lazo ajustable, tornillo de interferencia (diámetro del túnel), guía de LCP con clavija, medidor de túnel y de profundidad, pasahilos, suturas de tracción y tensor de injerto.",
      },
      {
        fix: "doble-boton",
        nombre: "Doble botón (all-inside)",
        intro: "Zócalos ciegos hechos con broca retrógrada, en vez de túneles completos. Cada extremo del injerto se fija con un botón de lazo ajustable. Permite tendones más cortos, triplicados o cuadruplicados.",
        pasos: [
          "Armar el injerto sobre un dispositivo de lazo ajustable con botón en cada extremo (principio GraftLink). Ejemplo descrito: aloinjerto de tibial anterior doblado de 8,5 mm y 290 mm, triplicado, que queda en 10 mm × 90 mm y se pretensa a 15 lb durante 20 minutos.",
          "Marcar en el injerto la profundidad dentro de cada zócalo (en el ejemplo, 20 mm en el fémur y 40 mm en la tibia). Otra descripción calcula el largo mínimo como tramo intraarticular + 15 mm (fémur) + 20 mm (tibia).",
          "Zócalo tibial retrógrado con broca de 10,5 mm y 45 mm de largo, dejando 7 mm de puente óseo. La guía de LCP apoyada en la huella tibial, con control fluoroscópico, protege las estructuras poplíteas.",
          "Zócalo femoral de afuera hacia adentro desde el cóndilo medial: 22 mm de largo y a 8 mm del borde cartilaginoso. Biselar el borde posterior del zócalo.",
          "Pasar los hilos guía por el portal anteromedial. Llevar primero el extremo tibial y voltear su botón sobre la cortical anterior de la tibia. Después llevar el extremo femoral hasta el fondo del zócalo y voltear su botón.",
          "Tensar primero el lado femoral. Luego flexionar a 90°, aplicar cajón anterior y tensar el lado tibial. Controlar con fluoroscopía de frente y de perfil.",
        ],
        pro: "Dos incisiones de 1 cm, menos hueso perforado, injertos más cortos y tensado desde ambos lados. La guía protege los vasos poplíteos.",
        con: "Hay que calcular los largos con precisión: un injerto demasiado largo toca fondo en el zócalo. Requiere broca retrógrada y lazos ajustables (más implantes) y tiene curva de aprendizaje.",
        mesa: "Broca retrógrada con vainas de clavija, guía de LCP, pasahilos e hilos guía, dispositivo de lazo ajustable con botón en cada extremo, tabla de armado con postes, tensor de injerto, cánula posteromedial (8,25 × 7 cm en la descripción) y fluoroscopio.",
      },
    ],
    tip: "En rodillas de cadáver, la monobanda mejora pero no normaliza la traslación tibial posterior (3,2 mm a 30° y 4,2 mm a 90°, contra 2,1 y 3,5 mm de la rodilla intacta). Es un modelo con injertos porcinos y rodillas embalsamadas (Orthop J Sports Med 2026). En la clínica, varias revisiones no encontraron superioridad funcional de la doble banda a medio y largo plazo. Criterio del equipo quirúrgico: cuando se elige botón cortical autoajustable, se combina con tornillo de interferencia en LCP; el recto anterior, por su largo y su buen diámetro cosechado con stripper de 9 mm, se adapta bien a esa combinación. Es un criterio según experiencia que se revisa a medida que cambia la evidencia.",
  },
  {
    id: "lcp-db",
    ligamentos: ["lcp"],
    destacado: true,
    haz: 2,
    nombre: "LCP doble banda (AL + PM)",
    diametro: "AL ≥ 9 mm · PM ≥ 7 mm",
    resumen: "Reconstruye las dos bandas con dos injertos: la anterolateral (AL), más grande, que tensa en flexión, y la posteromedial (PM), más chica, que tensa en extensión. Reproduce mejor la fisiología y, en cadáver, restituye la traslación posterior. En la clínica la evidencia es discutida. Requiere dos túneles femorales, más injerto y más tiempo.",
    pasos: [
      "Elegir dos injertos independientes: uno más grueso para la AL (por ejemplo aloinjerto de Aquiles o isquiotibiales cuádruple) y uno más fino para la PM (semitendinoso o aloinjerto de tibial anterior). También se describe recto anterior para una banda y semitendinoso para la otra.",
      "Calibrar cada injerto por separado: AL de 9 mm o más y PM de 7 mm o más. Después medirlos juntos en el calibrador, porque pasan por el mismo túnel tibial.",
      "Identificar cada injerto con suturas de colores distintos, o marcar solo los de la AL, para no confundirlos en el campo.",
      "Túnel tibial único (12 mm en la técnica anatómica descrita), en la huella tibial y a 7 mm por delante del reborde \"copa de champagne\".",
      "Dos túneles femorales en la pared lateral del cóndilo medial: la AL (11 mm en la técnica descrita) junto al cartílago y la PM (7 mm) más abajo y más atrás, dejando un puente óseo de unos 2 mm.",
      "Pasar los dos injertos por la tibia y fijar cada banda en su túnel femoral. Fijar la tibia con cajón anterior aplicado: primero la AL a 90° de flexión y después la PM a 0° (extensión).",
      "Revisar la estabilidad y el rango de movimiento. Un ángulo de fijación equivocado sobreconstriñe el injerto y puede dejar laxitud más adelante.",
    ],
    variantes: [
      {
        fix: "boton-tornillo",
        nombre: "Botón + tornillo",
        intro: "Un botón de lazo ajustable por banda en cada túnel femoral y tornillos de interferencia en el túnel tibial común.",
        pasos: [
          "Armar cada banda sobre su botón de lazo ajustable, con el tendón puro plegado. Los extremos tibiales llevan suturas de tracción, de color distinto para la AL y la PM.",
          "Pasar la AL y la PM por el túnel tibial común hacia sus túneles femorales. Voltear cada botón sobre la cortical medial y ajustar el lazo hasta la marca de profundidad.",
          "Tibia: fijar primero la AL con la rodilla a 90° y cajón anterior, con un tornillo de interferencia. Después fijar la PM con la rodilla a 0°.",
          "Planificar antes de perforar el diámetro del túnel tibial y de los tornillos: tienen que caber los dos injertos y los dos tornillos.",
        ],
        pro: "Cada banda se tensa de forma independiente en su ángulo. Los botones fijan en cortical sin ocupar los túneles femorales, que quedan cerca entre sí.",
        con: "Más implantes y más pasos. Dos tornillos en un mismo túnel tibial exigen planificar bien los diámetros. Efecto bungee del lazo en cada banda.",
        mesa: "Dos injertos calibrados, dos botones de lazo ajustable, tornillos de interferencia (dos diámetros), guía de LCP, pasahilos, suturas de colores, medidor de túnel y de profundidad.",
      },
      {
        fix: "doble-boton",
        nombre: "Doble botón (all-inside)",
        intro: "Dos injertos independientes (por ejemplo semitendinoso y gracilis del mismo lado, o semitendinoso de ambos lados), cada uno triplicado o cuadruplicado. Se fijan en dos zócalos femorales y se tensan por separado en un único zócalo tibial.",
        pasos: [
          "Armar cada injerto con el principio GraftLink y un dispositivo de lazo ajustable. Marcar los lazos de la AL y dejar sin marca los de la PM.",
          "Calcular los largos: mínimo de cada injerto = tramo intraarticular estimado + 15 mm (zócalo femoral) + 20 mm (zócalo tibial). Medir cada diámetro femoral por separado y los dos injertos juntos para el zócalo tibial. Perforar los zócalos 1 mm más chicos que el diámetro medido.",
          "Zócalo tibial con broca retrógrada y visión directa de la huella por el portal posteromedial, dejando al menos 10 mm de puente óseo. Pasar dos hilos guía, uno por el portal anteromedial y otro por el posteromedial.",
          "Dos zócalos femorales de 15 mm, uno por banda, cada uno con su hilo guía.",
          "Llevar la AL al zócalo tibial y fijarla en el fémur hasta que toque fondo. Repetir con la PM, que en la tibia pasa por dentro (medial) y por detrás de la AL.",
          "Pasar los dos lazos tibiales por un único botón precontorneado y asentarlo sin ajustar. Tensar cada banda en su ángulo, con cajón anterior: la AL a 90–105° de flexión y la PM a 0°. Confirmar con el gancho palpador.",
          "Para avanzar el injerto, tirar del lazo ajustable y no de los cabos de acortamiento.",
        ],
        pro: "Sin túneles completos, con injertos autólogos más cortos y tensado independiente de cada banda. Sus autores lo proponen como una vía con menor riesgo vascular.",
        con: "Es la variante más exigente: cálculo de largos, varios hilos guía rotulados y tres puntos de fijación. Un error de largo o una confusión de lazos no se corrige fácil. Mayor costo en implantes.",
        mesa: "Por cada injerto, un lazo ajustable con botón femoral y otro lazo ajustable para la tibia; botón tibial precontorneado para los dos lazos, broca retrógrada, guía de LCP, hilos guía rotulados, calibrador con bloque de medida y gancho palpador.",
      },
    ],
    tip: "Los ángulos de fijación varían entre descripciones: AL a 90° (hasta 105° en all-inside) y PM a 0°, o PM a 30° en otras técnicas. Un estudio en cadáver recomienda fijar la AL a 90° porque fijarla en extensión o a 30° sobreconstriñe el injerto. Seguí el protocolo del cirujano. En cadáver, la doble banda llevó la traslación posterior a valores sin diferencia con la rodilla intacta (2,6 mm a 30° y 3,7 mm a 90°; Orthop J Sports Med 2026). Con lesión asociada de la esquina posterolateral, ni la monobanda ni la doble banda normalizaron por sí solas la rotación externa.",
  },
  {
    id: "recto-ant-lcp",
    ligamentos: ["lcp"],
    nombre: "Recto anterior (Rectus Femoris) para LCP",
    diametro: "8.5–9 mm (cosechado con stripper)",
    resumen: "Injerto de tendón puro (sin taco óseo) cada vez más usado en LCP: se cosecha con stripper de 8.5-9 mm, se pliega y el largo total resultante se ajusta bien al recorrido de los túneles tibial y femoral de LCP, más extensos que los de LCA.",
    pasos: [
      "Identificar el plano entre el tendón del recto anterior y el vasto intermedio, 3-4 cm proximal al borde superior de la rótula.",
      "Cosechar con stripper de 8.5-9 mm, extendiendo la disección hasta obtener longitud suficiente para plegar.",
      "Plegar el injerto y confirmar que el largo total cubre el recorrido combinado de ambos túneles (tibial + femoral), más extensos que en LCA.",
      "Definir sistema de fijación (botón suspensorio o tornillos) según la longitud final y el diámetro de los túneles.",
    ],
    tip: "A diferencia de HTH o isquiotibiales, no tiene grandes variantes de técnica — es tendón puro en toda su extensión. La literatura reciente lo describe también en reconstrucción de LCP con doble haz combinando recto anterior y semitendinoso. Criterio del equipo quirúrgico: se elige cuando se decide un sistema de botón cortical de fijación, generalmente autoajustable, combinado con tornillo de interferencia en LCP, por el largo total del injerto plegado y su buen diámetro cosechado con stripper de 9 mm. También se usa en LCA cuando los isquiotibiales se necesitan para otro gesto quirúrgico.",
  },
  {
    id: "aug-cinta",
    ligamentos: ["otras", "lca"],
    nombre: "Aumentación con cinta de sutura (InternalBrace / SwivelLock)",
    diametro: "no aplica (cinta, no injerto biológico)",
    resumen: "Refuerzo sintético sobre reparación primaria o injerto biológico (autoinjerto o BTB), fijado con anclaje SwivelLock de 4.75 mm. No reemplaza al ligamento nativo ni al injerto — es un estabilizador secundario.",
    pasos: [
      "Confirmar que el ligamento nativo o el injerto tiene calidad suficiente para ser reforzado (no reemplazado) — indicado sobre todo en roturas proximales con remanente reducible.",
      "Posicionar la cinta (FiberTape o equivalente) siguiendo el trayecto anatómico del ligamento nativo o paralelo al injerto.",
      "Fijar con anclaje SwivelLock de 4.75 mm en la tibia proximal, distal a la entrada del túnel tibial.",
      "Tensionar el injerto de forma independiente a la cinta — la cinta se fija con la rodilla en extensión completa para reflejar la longitud terminal del LCA.",
      "Documentar el uso del implante sintético en el parte quirúrgico.",
    ],
    tip: "La tensión debe fijarse independiente del injerto: si la cinta se tensa junto con el injerto, puede generar stress shielding y limitar la ligamentización natural. Consenso internacional (Sonnery-Cottet et al., Arthroscopy 2025, 53 expertos): 'fuertemente recomendado' en pacientes jóvenes/activos con injerto de isquiotibiales, pivote grado III, hiperextensión de rodilla y pacientes esqueléticamente inmaduros; 'recomendado' en revisión y LCA crónico. Un metaanálisis 2026 con el equipo de Helito confirma menor tasa de falla con isquiotibiales + InternalBrace vs. isquiotibiales solo.",
  },
  {
    id: "larson-mod",
    ligamentos: ["lce"],
    nombre: "Larson modificada (alternativa a LaPrade para colateral externo)",
    diametro: "según técnica (injerto único de semitendinoso, dos fascículos)",
    resumen: "Reconstrucción con un solo injerto de semitendinoso dividido en dos fascículos (uno para LCL, otro para poplíteo-peroneo), reproduciendo el patrón de carga fisiológico entre ambos. Técnicamente más simple que LaPrade de 3 estructuras.",
    pasos: [
      "Cosechar semitendinoso completo — un fascículo reconstruye el ligamento poplíteo-peroneo (PFL) y el otro el colateral externo (LCL).",
      "Crear túneles femorales para LCL y tendón poplíteo en sus inserciones anatómicas.",
      "Crear túnel fibular desde la inserción anatómica del LCL hasta la porción posteromedial proximal de la cabeza del peroné (inserción del PFL).",
      "Fijar cada fascículo de forma independiente con tornillo interferencial pequeño intrafibular, con la tensión y el ángulo de flexión correspondiente a cada uno.",
    ],
    tip: "Estudios biomecánicos no encontraron diferencias en laxitud varo/rotación externa entre Larson, Larson modificada y LaPrade — es una alternativa válida cuando se busca simplicidad técnica con un solo injerto. Criterio del equipo quirúrgico: en cirugías multiligamentarias se elige la Larson modificada porque funciona muy bien y demanda menos tiempo quirúrgico que la LaPrade, y se reserva el aloinjerto para LCA y LCP. Es un criterio según experiencia que se revisa a medida que cambia la evidencia científica.",
  },
  {
    id: "lemaire-mod",
    ligamentos: ["otras", "lca"],
    nombre: "Refuerzo extra-articular tipo Lemaire modificada (LET)",
    diametro: "franja de banda iliotibial de ~8 cm x 1 cm",
    resumen: "Tenodesis lateral extra-articular con banda iliotibial, como refuerzo asociado a la reconstrucción de LCA — reduce inestabilidad rotatoria anterolateral y fuerza sobre el injerto, con menor tasa de re-ruptura reportada en estudios recientes.",
    pasos: [
      "Incisión lateral desde el nivel de la inserción femoral del LCL, extendida 5 cm proximal.",
      "Cosechar una franja central de banda iliotibial de ~8 cm x 1 cm, dejándola fija distalmente al tubérculo de Gerdy.",
      "Pasar la franja profundo al ligamento colateral externo y fijar en el fémur, evitando convergencia con el túnel femoral del LCA (dirigir el socket 30° proximal y ≥20° anterior).",
      "Tensionar con la rodilla en 60-90° de flexión y rotación neutra/interna leve antes de la fijación definitiva.",
    ],
    tip: "El riesgo principal es la convergencia de túneles con el LCA — según estudios de tomografía, puede llegar al 70% si no se angula correctamente el socket femoral. Consenso internacional 2025 (Sonnery-Cottet): ya no se indica de rutina, sino selectivamente en pacientes de 14-25 años con ≥2 de estos factores: retorno a deporte de contacto/pivote, pivot-shift grado ≥2, o hiperlaxitud generalizada/hiperextensión >10°. También indicada en fractura de Segond, LCA crónico, o signo de muesca femoral lateral en radiografía.",
  },
  {
    id: "lcp-no-anat",
    ligamentos: ["lcp"],
    nombre: "Tenodesis posterolateral no anatómica para aumentación de LCP",
    diametro: "LCP 8–9 mm · tenodesis 7–8 mm (túnel tibial común 11–14 mm)",
    resumen: "Aumentación de la reconstrucción de LCP de banda simple con una tenodesis posterolateral: un segundo injerto sale por detrás del cóndilo femoral lateral (over-the-top) y se fija en la cortical lateral. Sus autores la proponen en la reconstrucción primaria de rupturas grado III de LCP, aisladas o con lesión baja de esquina posterolateral, para controlar la traslación tibial posterior y la rotación externa residuales. Es una nota técnica (Arthroscopy Techniques, 2025) con 4 casos por variante de injerto, sin resultados clínicos ni grupo comparativo: describe una técnica, no demuestra su eficacia. Un estudio biomecánico posterior en cadáver (2026) mostró que agregarla controla la rotación externa; sigue sin haber resultados clínicos (ver el capítulo más abajo).",
    pasos: [
      "Confirmar la indicación descrita: reconstrucción primaria de LCP en ruptura grado III, aislada o con lesión baja de esquina posterolateral. El artículo no describe contraindicaciones.",
      "Elegir el injerto, sin taco óseo: dos injertos independientes (autoinjerto o aloinjerto) — LCP de 8–9 mm y al menos 12 cm, tenodesis de 7–8 mm y más de 16 cm — o un aloinjerto de Aquiles en Y, con la rama común en la tibia y las otras dos para LCP y tenodesis.",
      "Preparar los extremos con sutura no reabsorbible tipo Bunnell y suturas de alta resistencia de distintos colores para identificar cada injerto, y envolverlos en gasa embebida en vancomicina hasta usarlos.",
      "Medir juntos ambos injertos: el túnel tibial único (técnica transtibial clásica de LCP, confirmado con fluoroscopía) debe alojar los dos extremos, entre 11 y 14 mm. Hacer el túnel femoral del LCP con la técnica clásica.",
      "Por una incisión lateral de 4–5 cm a la altura del epicóndilo, abrir la cintilla iliotibial hasta el hueso y preparar el túnel femoral de la tenodesis: 3 mm distal y 3 mm anterior al epicóndilo lateral (a la altura del surco poplíteo, según el estudio biomecánico de 2026), incompleto, del diámetro del injerto y de 20–25 mm de profundidad.",
      "Pasar los injertos en retrógrado por el túnel tibial con la cánula PassPort (12 mm × 5 cm) y un lazo de alambre. Fijar primero el extremo proximal del LCP en su túnel femoral (tornillo de interferencia o suspensión cortical).",
      "Pasar una pinza doble desde la incisión lateral, por detrás del cóndilo lateral, hasta el portal anteromedial. Con ella traer el hilo y llevar el extremo proximal del injerto de tenodesis desde el interior de la articulación hacia afuera (over-the-top), con control artroscópico.",
      "Fijar el LCP en la tibia con tornillo de interferencia a 90° de flexión, cajón anterior máximo y rotación neutra del pie. Por último, fijar la tenodesis en la cortical lateral del fémur con una grapa con espículas, con la rodilla en extensión completa y rotación neutra del pie.",
      "Opcional según los autores: doble fijación tibial con ancla sin nudos (SwiveLock SP 4,75 mm) o grapa, usando los cabos libres. Al terminar, tomar controles radiográficos y fluoroscópicos.",
    ],
    video: {"url": "https://www.sciencedirect.com/science/article/pii/S2212628724003001", "label": "Ver el artículo y su video de la técnica (acceso abierto)", "nota": "Arthroscopy Techniques 2025;14(1):103167. El Video 1 está en la página del artículo, en la sección Technique Video."},
    tip: "Trampas que señala el artículo: injertos que se enganchan en los portales (la cánula PassPort ayuda) y tensado inadecuado. Para la mesa: portales anteromedial y anterolateral amplios, y respetar el orden de fijación (LCP femoral, LCP tibial, tenodesis). Instrumental mencionado: cánula PassPort, pinza doble, grapa con espículas, tornillo de interferencia o botón, fluoroscopio. Rehabilitación descrita: órtesis dinámica de LCP 8 semanas, carga según tolerancia desde el día 1, movilidad desde las 2 semanas, completa a las 6 semanas como máximo y deporte a los 10 meses. Desventajas: requiere una incisión lateral extra, con aloinjerto implica costo y con autoinjerto morbilidad del sitio dador.",
  },
];

const IMPLANTES = [
  {
    nombre: "Tornillo interferencial metálico",
    fijacion: "Aperture (en la entrada del túnel)",
    ventajas: "Alta resistencia inicial, técnica muy difundida, costo moderado",
    consideraciones: "Artefacto en RMN/TC, riesgo de daño al injerto durante la inserción",
    uso: "LCA y LCP primarios, fijación femoral y tibial",
  },
  {
    nombre: "Tornillo interferencial bioabsorbible",
    fijacion: "Aperture",
    ventajas: "Sin artefacto radiológico significativo, se reabsorbe con el tiempo",
    consideraciones: "Resistencia inicial algo menor, posible reacción a cuerpo extraño",
    uso: "LCA/LCP primarios, pacientes con seguimiento por imágenes frecuente",
  },
  {
    nombre: "Botón cortical (suspensorio)",
    fijacion: "Cortical (suspensión en la corteza ósea)",
    ventajas: "Fijación muy firme en hueso cortical, ideal para túneles cortos",
    consideraciones: "Efecto \"bungee\" por elongación del lazo, requiere ajuste de longitud preciso",
    uso: "Fijación femoral en isquiotibiales y cuádriceps, también en colaterales",
  },
  {
    nombre: "Sistema híbrido (botón + tornillo)",
    fijacion: "Cortical + aperture combinada",
    ventajas: "Combina fijación primaria firme con relleno del túnel",
    consideraciones: "Mayor tiempo quirúrgico, más pasos técnicos",
    uso: "LCP monobanda y doble banda (botón femoral + tornillo tibial), revisiones o túneles de diámetro irregular",
  },
  {
    nombre: "Doble botón de lazo ajustable (all-inside)",
    fijacion: "Cortical en ambos extremos (zócalos ciegos)",
    ventajas: "Injertos más cortos, menos hueso perforado y tensado desde el fémur y la tibia",
    consideraciones: "Exige calcular el largo con precisión; más implantes y curva de aprendizaje",
    uso: "LCP monobanda y doble banda all-inside; también LCA all-inside",
  },
  {
    nombre: "Ancla de sutura con cinta (InternalBrace)",
    fijacion: "Cortical, punto a punto",
    ventajas: "Permite aumentación sin injerto biológico adicional, técnica rápida",
    consideraciones: "No sustituye a un injerto cuando hay pérdida de sustancia relevante",
    uso: "Aumentación de LCA agudo y de ligamentos colaterales",
  },
  {
    nombre: "Grapa (staple) ósea",
    fijacion: "Cortical externa",
    ventajas: "Simple, económica, fácil de retirar si es necesario",
    consideraciones: "Menor uso actual, prominencia de partes blandas",
    uso: "Fijación tibial complementaria o de refuerzo",
  },
];

const PAPERS = [
  {
    titulo: "Preparación de aloinjerto hueso-tendón-hueso: técnica reproducible para reducir tiempo quirúrgico",
    revista: "Video Journal of Sports Medicine",
    fecha: "2025",
    tags: ["LCA", "HTH", "técnica quirúrgica"],
    nuevo: true,
    resumen: "Describe el tallado de tacos óseos a 25-30 mm con sierra angulada (70° tibial, 45° patelar) hasta calibrar el injerto en un medidor de 10 mm por ambos lados.",
    url: "https://pubmed.ncbi.nlm.nih.gov/40308679/",
  },
  {
    titulo: "Reconstrucción anatómica de esquina posterolateral: conceptos actuales de manejo y rehabilitación",
    revista: "J Arthrosc Surg Sports Med",
    fecha: "2025",
    tags: ["colateral externo", "técnica quirúrgica", "LCL"],
    nuevo: true,
    resumen: "Revisión de la técnica LaPrade y sus variantes con autoinjerto de peroneo largo, con referencias anatómicas precisas para el túnel femoral del complejo posterolateral.",
    url: "https://jassm.org/anatomic-reconstruction-techniques-for-posterolateral-corner-injuries-current-concepts-in-management-and-rehabilitation/",
  },
  {
    titulo: "La preservación de remanente mejora la supervivencia del injerto a 10 años y la estabilidad rotacional en reconstrucción con isquiotibiales",
    revista: "Arthroscopy (ScienceDirect)",
    fecha: "2025",
    tags: ["LCA", "preservación de remanente", "isquiotibiales"],
    nuevo: true,
    resumen: "Seguimiento a 10 años que muestra mejor supervivencia del injerto y estabilidad rotacional con preservación de remanente, sin diferencias significativas en resultados reportados por el paciente ni progresión de artrosis.",
    url: "https://pubmed.ncbi.nlm.nih.gov/40749859/",
  },
  {
    titulo: "Reparación de LCA con aumentación de InternalBrace: guía de técnica",
    revista: "Video Journal of Sports Medicine",
    fecha: "Nov 2025",
    tags: ["LCA", "InternalBrace", "técnica quirúrgica"],
    nuevo: true,
    resumen: "Describe la aumentación con cinta de sutura en roturas proximales de LCA con remanente reducible, fijada con anclaje SwivelLock, como refuerzo de la ligamentización y estabilizador secundario.",
    url: "https://pubmed.ncbi.nlm.nih.gov/41262744/",
  },
  {
    titulo: "Reconstrucción de LCP con doble haz usando injertos de recto anterior y semitendinoso",
    revista: "Arthroscopy Techniques",
    fecha: "2025",
    tags: ["LCP", "recto anterior", "técnica quirúrgica"],
    nuevo: true,
    resumen: "Describe la técnica de doble haz combinando tendón del recto anterior (cuádriceps superficial) con semitendinoso, aprovechando el mayor largo disponible para cubrir túneles de LCP más extensos que los de LCA.",
    url: "https://pubmed.ncbi.nlm.nih.gov/40656741/",
  },
  {
    titulo: "Larson modificada: reconstrucción de esquina posterolateral reproduciendo el patrón de tensión fisiológica de LCL y ligamento poplíteo-peroneo",
    revista: "BMC Sports Science, Medicine and Rehabilitation",
    fecha: "2012 (referencia histórica vigente)",
    tags: ["colateral externo", "Larson", "técnica quirúrgica"],
    nuevo: false,
    resumen: "Estudios biomecánicos posteriores no encontraron diferencias en laxitud entre Larson, Larson modificada y LaPrade, validando la modificada como alternativa técnicamente más simple.",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3413581/",
  },
  {
    titulo: "Tenodesis lateral extra-articular modificada de Lemaire: fijación con técnica inlay y ancla sin nudos",
    revista: "Arthroscopy Techniques",
    fecha: "2023",
    tags: ["LCA", "Lemaire", "LET", "técnica quirúrgica"],
    nuevo: false,
    resumen: "Describe una modificación de fijación proximal que reduce el riesgo de convergencia con el túnel femoral del LCA, manteniendo bajo perfil óseo.",
    url: "https://pubmed.ncbi.nlm.nih.gov/37780650/",
  },
  {
    titulo: "Técnica modificada de reconstrucción combinada de colateral interno profundo y superficial (Lind modificada)",
    revista: "Arthroscopy Techniques",
    fecha: "Ene 2025",
    tags: ["colateral interno", "técnica quirúrgica"],
    nuevo: true,
    resumen: "Un estudio biomecánico no publicado citado en el artículo muestra que esta técnica restaura la cinemática de rodilla intacta tras inestabilidad simulada, algo que una reconstrucción de un solo fascículo no lograba.",
    url: "https://pubmed.ncbi.nlm.nih.gov/40548038/",
  },
  {
    titulo: "Tenodesis posterolateral no anatómica para aumentación de reconstrucción de LCP",
    revista: "Arthroscopy Techniques",
    fecha: "Ene 2025",
    tags: ["LCP", "no anatómica", "técnica quirúrgica"],
    nuevo: true,
    resumen: "Los autores describen esta técnica de aumentación ante la laxitud residual reportada en alrededor de 26% de las reconstrucciones de LCP con cajón posterior grado I-II.",
    url: "https://pubmed.ncbi.nlm.nih.gov/39989706/",
  },
  {
    titulo: "Indicaciones para procedimientos extra-articulares laterales en LCA: consenso internacional (Parte I)",
    revista: "Arthroscopy",
    fecha: "Sep 2025",
    tags: ["LCA", "Lemaire", "LET", "InternalBrace"],
    nuevo: true,
    resumen: "Sonnery-Cottet y 53 expertos internacionales definen por consenso Delphi cuándo el refuerzo extra-articular es 'fuertemente recomendado', 'recomendado' o 'a considerar' — deja de ser un add-on de rutina y pasa a indicación selectiva por factores de riesgo.",
    url: "https://doi.org/10.1016/j.arthro.2025.06.012",
  },
  {
    titulo: "InternalBrace con isquiotibiales reduce la tasa de falla manteniendo resultados funcionales similares",
    revista: "Am J Sports Med",
    fecha: "2026",
    tags: ["LCA", "InternalBrace", "isquiotibiales"],
    nuevo: true,
    resumen: "Metaanálisis con Camilo Helito como coautor: la aumentación con cinta de sutura sobre injerto de isquiotibiales muestra menor tasa de falla que la técnica sin aumentar, con tasas de complicación similares.",
    url: "https://pubmed.ncbi.nlm.nih.gov/41562435/",
  },
    {
    titulo: "Estabilización artroscópica del menisco lateral hipermóvil mediante técnica de reparación todo dentro",
    revista: "Arthroscopy techniques",
    fecha: "2026 Nov",
    tags: ["menisco lateral", "hipermobilidad", "artroscopia", "técnica all-inside"],
    nuevo: true,
    resumen: "Se presenta una técnica artroscópica minimamente invasiva para estabilizar el menisco lateral hipermóvil mediante suturas verticales secuenciales, restaurando la integridad meniscocapsular mientras se preserva la movilidad fisiológica. Este abordaje tissue-preserving proporciona una estrategia reproducible para el tratamiento de esta causa poco frecuente de dolor posterolateral y síntomas mecánicos de rodilla.",
    url: "https://pubmed.ncbi.nlm.nih.gov/42877523/",
  },
    {
    titulo: "Preempapado de injertos con vancomicina en reconstrucciones ligamentarias: estado actual y evidencia específica por tipo de injerto",
    revista: "Journal of ISAKOS : joint disorders & orthopaedic sports medicine",
    fecha: "2026 Nov 7",
    tags: ["vancomicina", "LCA", "injertos ligamentarios", "profilaxis infecciones"],
    nuevo: true,
    resumen: "El preempapado de injertos con vancomicina se asocia con menores tasas de artritis séptica después de reconstrucción del ligamento cruzado anterior, particularmente con autoinjertos de isquiotibiales, aunque la evidencia clínica es predominantemente observacional y limitada para otros tipos de injertos. Su uso debe considerarse como complemento a la profilaxis sistémica estándar dentro de protocolos estandarizados, sin reemplazar medidas establecidas de prevención de infecciones.",
    url: "https://pubmed.ncbi.nlm.nih.gov/42998406/",
  },
    {
    titulo: "Técnica Híbrida Secuencial de Sutura Meniscal",
    revista: "Arthroscopy techniques",
    fecha: "2026 Nov",
    tags: ["menisco", "sutura continua", "reparación meniscal", "técnica híbrida"],
    nuevo: true,
    resumen: "Se describe una técnica de reparación meniscal que combina fijación inicial all-inside con suturas adicionales outside-in utilizando el extremo libre del implante, logrando múltiples puntos de fijación desde un único dispositivo de manera segura y costo-efectiva. Esta estrategia híbrida expande la aplicabilidad de las técnicas de sutura continua y potencialmente mejora la estabilidad biomecánica en la preservación meniscal.",
    url: "https://pubmed.ncbi.nlm.nih.gov/42831213/",
  },
    {
    titulo: "La tenodesis extraarticular lateral en la reconstrucción del ligamento cruzado anterior mejora la fuerza y el grosor del cuádriceps en los primeros 9 meses, con predominio en el vasto intermedio",
    revista: "The Knee",
    fecha: "2026 Dec",
    tags: ["LCA", "tenodesis extraarticular", "cuádriceps", "atrofia muscular"],
    nuevo: true,
    resumen: "La adición de tenodesis extraarticular lateral a la reconstrucción del ligamento cruzado anterior acelera la recuperación de la fuerza y el grosor del cuádriceps entre los 3 y 9 meses postoperatorios, particularmente en el vasto intermedio, sin diferencias significativas en las puntuaciones funcionales IKDC. Esta técnica ofrece una ventaja biomecánica en la restauración precoz de la masa muscular del cuádriceps durante el primer año de rehabilitación.",
    url: "https://pubmed.ncbi.nlm.nih.gov/42623902/",
  },
    {
    titulo: "Lesiones combinadas del ligamento cruzado anterior y colateral medial: manejo no operatorio favorable en lesiones grado I y sin beneficio evidente del tratamiento agudo versus diferido en lesiones grado II y III. Estudio multicéntrico retrospectivo de la Sociedad Francesa de Artroscopia",
    revista: "Knee surgery, sports traumatology, arthroscopy : official journal of the ESSKA",
    fecha: "2026 Nov 24",
    tags: ["LCA", "LCM", "manejo quirúrgico", "reconstrucción ligamentaria"],
    nuevo: true,
    resumen: "En lesiones combinadas de LCA-LCM, el manejo no operatorio de lesiones grado I del LCM mostró resultados funcionales favorables. Para lesiones grado II y III, no hubo diferencias significativas en resultados entre tratamiento quirúrgico agudo versus diferido, aunque estos hallazgos son exploratorios debido a tamaños muestrales pequeños en los subgrupos de comparación de timing.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43076092/",
  },
    {
    titulo: "Reconstrucción del ligamento cruzado anterior revisional y procedimientos asociados",
    revista: "Instructional course lectures",
    fecha: "2027",
    tags: ["lca revisional", "inestabilidad rotatoria", "laxitud medial", "pendiente tibial"],
    nuevo: true,
    resumen: "La cirugía revisional del ligamento cruzado anterior requiere evaluación integral de múltiples factores contribuyentes a la sobrecarga del injerto e inestabilidad persistente, incluyendo laxitud rotatoria, inestabilidad del lado medial, pendiente tibial posterior aumentada y deficiencia meniscal. Esta aproximación comprehensiva difiere significativamente de la reconstrucción primaria y es esencial para el éxito quirúrgico.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43076651/",
  },
    {
    titulo: "Resultados clínicos después de reconstrucción del ligamento cruzado anterior combinada con restauración del cartílago: revisión sistemática con síntesis narrativa y metaanálisis exploratorio",
    revista: "The Knee",
    fecha: "2026 Nov 27",
    tags: ["LCA", "cartílago articular", "restauración cartilaginosa", "resultados clínicos"],
    nuevo: true,
    resumen: "Pacientes sometidos a reconstrucción del LCA combinada con restauración cartilaginosa muestran mejora general en función de rodilla, dolor y actividad, aunque la confianza en la magnitud de estos efectos es limitada por la heterogeneidad sustancial, diseños predominantemente observacionales y comparaciones pre-post sin control. La tasa de retorno al deporte fue de 83,6%, con mayores efectos en cohorts de injerto osteocondral autólogo y reoperaciones reportadas solo en grupos de implante de condrocitos autólogos.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43103023/",
  },
    {
    titulo: "La recuperación de la fuerza muscular absoluta preoperatoria en cuádriceps e isquiotibiales al momento del retorno al deporte no afectó la tasa de segunda lesión de ligamento cruzado anterior: estudio de registro",
    revista: "BMC sports science, medicine & rehabilitation",
    fecha: "2026 Nov 28",
    tags: ["LCA", "fuerza muscular", "retorno al deporte", "lesión recurrente"],
    nuevo: true,
    resumen: "En 190 pacientes sometidos a reconstrucción de LCA, la recuperación de ≥90% de la fuerza muscular absoluta preoperatoria en cuádriceps e isquiotibiales al retorno al deporte no mostró diferencias significativas en la tasa de segunda lesión de LCA (16,3% de incidencia global). Este hallazgo sugiere que otros factores biomecánicos y neuromusculares más allá de la fuerza absoluta pueden ser relevantes para la prevención de lesiones recurrentes.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43106637/",
  },
    {
    titulo: "Estrategia innovadora de autoinjerto para lesión multiligamentaria crónica de rodilla utilizando tendón peroneo largo bilateral y tendón de Aquiles ipsilateral: reporte de caso",
    revista: "Case reports in surgery",
    fecha: "2026",
    tags: ["lesión multiligamentaria", "autoinjerto", "reconstrucción ligamentaria", "rodilla"],
    nuevo: true,
    resumen: "Se presenta la reconstrucción exitosa de una lesión multiligamentaria completa (LCA, LCP y ángulo posterolateral) mediante autoinjertos de tendón peroneo largo ipsilateral para LCA, tendón de Aquiles ipsilateral para LCP, y tendón peroneo largo contralateral para el ángulo posterolateral. Esta estrategia preserva los estabilizadores dinámicos nativos de la rodilla y demuestra ser efectiva en contextos donde los aloinjertos no están disponibles.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43107363/",
  },
    {
    titulo: "Cambios Seriales del Diámetro del Injerto en la Reconstrucción del Ligamento Cruzado Anterior Utilizando Aloinjerto",
    revista: "Cartilage",
    fecha: "2026 Dec",
    tags: ["LCA", "aloinjerto", "diámetro del injerto", "MRI"],
    nuevo: true,
    resumen: "El diámetro del injerto de LCA demuestra un engrosamiento máximo al año postoperatorio seguido de reducción gradual hasta los 2 años, aunque permanece significativamente más grueso que en el período inmediato. Estos cambios morfológicos no se correlacionan con los resultados funcionales ni la estabilidad postoperatoria reportados por los pacientes.",
    url: "https://pubmed.ncbi.nlm.nih.gov/42011883/",
  },
    {
    titulo: "Comparación de resultados clínicos entre injertos de isquiotibiales trenzados de triple banda versus convencionales de cuádruple banda en reconstrucción de ligamento cruzado anterior",
    revista: "International orthopaedics",
    fecha: "2026 Dec",
    tags: ["lca", "injerto isquiotibial", "técnica trenzada", "diámetro del injerto"],
    nuevo: true,
    resumen: "La técnica de injerto trenzado de triple banda produjo injertos de mayor diámetro y mejores puntuaciones funcionales (IKDC y Lysholm) en seguimiento a medio plazo en comparación con la técnica convencional de cuádruple banda, manteniendo ventaja funcional incluso después de ajustar por diámetro del injerto, lo que sugiere una ventaja estructural independiente del grosor.",
    url: "https://pubmed.ncbi.nlm.nih.gov/42616116/",
  },
    {
    titulo: "Índice de amplitud intercondílea y fracaso del injerto en reconstrucción de ligamento cruzado anterior: estudio de cohorte retrospectivo",
    revista: "The Knee",
    fecha: "2026 Dec",
    tags: ["lca", "fracaso del injerto", "amplitud intercondílea", "diámetro del injerto"],
    nuevo: true,
    resumen: "El índice de amplitud intercondílea no se asoció significativamente con fracaso del injerto en reconstrucción de LCA, mientras que la edad menor y el diámetro más pequeño del injerto tibial fueron factores independientemente asociados al fracaso. La selección adecuada del tamaño del injerto y procedimientos complementarios como la tenodesis extraarticular lateral pueden considerarse en pacientes de alto riesgo.",
    url: "https://pubmed.ncbi.nlm.nih.gov/42641205/",
  },
    {
    titulo: "Reconstrucción del ligamento cruzado anterior con injerto de recto femoral cuádruple y fijación con botón suspensorio",
    revista: "Arthroscopy techniques",
    fecha: "2026 Nov 23",
    tags: ["LCA", "recto femoral", "autoinjerto", "fijación suspensoria"],
    nuevo: true,
    resumen: "Se presenta una técnica quirúrgica reproducible para reconstrucción del LCA utilizando autoinjerto de recto femoral cuádruple, que permite obtener diámetros de injerto comparables o superiores a los constructos de isquiotibiales tradicionales, preservando estructuras profundas del cuádriceps. Esta alternativa ofrece una opción con potencial biomecánico e integración biológica favorable, reduciendo la morbilidad del sitio donante.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43075503/",
  },
    {
    titulo: "Efectos clínicos de técnicas de preservación de remanente versus técnicas estándar sin preservación en reconstrucción de ligamento cruzado anterior: revisión sistemática y metaanálisis",
    revista: "Knee surgery, sports traumatology, arthroscopy : official journal of the ESSKA",
    fecha: "2026 Dec",
    tags: ["LCA", "preservación de remanente", "reconstrucción ligamentosa", "estabilidad articular"],
    nuevo: true,
    resumen: "La reconstrucción de LCA con preservación de remanente muestra mejora en estabilidad y cobertura sinovial comparada con técnicas sin preservación, siendo la técnica de sparing superior en estabilidad y la de augmentation en reducción de fallos. La longitud aumentada del remanente preservado correlaciona con mejor estabilidad funcional y reducción de complicaciones, con un ratio óptimo de preservación del 75%.",
    url: "https://pubmed.ncbi.nlm.nih.gov/41190954/",
  },
    {
    titulo: "El tejido remanente del ligamento cruzado anterior preservado se asocia con menor laxitud rotacional cuantitativa y mejor puntuación artroscópica del injerto en la reconstrucción doble haz: estudio pareado por propensity score",
    revista: "Journal of experimental orthopaedics",
    fecha: "2026 Oct",
    tags: ["LCA", "reconstrucción doble haz", "laxitud rotacional", "remanente"],
    nuevo: true,
    resumen: "La preservación de la continuidad femorotibial del tejido remanente del LCA durante la reconstrucción doble haz se asocia con menor velocidad angular rotatoria externa postoperatoria y mejor apariencia artroscópica del injerto. Estos hallazgos sugieren que la técnica de preservación del remanente puede mejorar los resultados mecánicos y biológicos, aunque se requieren estudios prospectivos mayores para establecer su relevancia clínica.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43116232/",
  },
    {
    titulo: "Excelentes resultados a 2 años de la reconstrucción de LCA all-inside con refuerzo interno (MUIB): Análisis de registro de 63 pacientes sin fallas de injerto",
    revista: "Orthopaedic surgery",
    fecha: "2026 Dec",
    tags: ["lca", "all-inside", "refuerzo interno", "resultados funcionales"],
    nuevo: true,
    resumen: "La técnica MUIB combinó reconstrucción all-inside de LCA con refuerzo de sutura interna, logrando cero fallas de injerto, resolución completa del dolor a los 6 meses y 95.2% de los pacientes con recuperación funcional superior al 90% a los 12 meses, sin diferencias significativas entre aloinjerto y autoinjerto. Esta técnica presenta un perfil de complicaciones excepcional sin infecciones, artrofibrosis ni complicaciones relacionadas con hardware que requieran reintervención.",
    url: "https://pubmed.ncbi.nlm.nih.gov/42878690/",
  },
    {
    titulo: "Técnica artroscópica para reparación de ligamento cruzado anterior aumentada con refuerzo interno: técnica actual",
    revista: "Journal of ISAKOS : joint disorders & orthopaedic sports medicine",
    fecha: "2026 Dec",
    tags: ["ligamento cruzado anterior", "reparación primaria", "refuerzo interno", "artroscopia"],
    nuevo: true,
    resumen: "La reparación primaria del ligamento cruzado anterior mediante fijación del muñón proximal con suturas de alta resistencia y refuerzo interno (internal brace) constituye una opción preservadora articular para desgarros proximales agudos seleccionados, permitiendo mantener mecanorreceptores propioceptivos nativos y evitar morbilidad de sitio donante. El refuerzo interno actúa como estabilizador mecánico secundario durante la fase inicial de cicatrización, compartiendo cargas para prevenir separación del sitio de reparación durante el movimiento temprano.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43063765/",
  },
    {
    titulo: "Reconstrucción anatómica combinada de la esquina posterolateral y la articulación tibioperonea proximal: estrategia quirúrgica para la inestabilidad posterolateral compleja de rodilla",
    revista: "Orthopaedic surgery",
    fecha: "2026 Dec",
    tags: ["esquina posterolateral", "tibioperonea proximal", "inestabilidad de rodilla", "reconstrucción ligamentaria"],
    nuevo: true,
    resumen: "Se describe una técnica de reconstrucción ligamentaria anatómica simultánea de la esquina posterolateral y la articulación tibioperonea proximal usando autoinjertos tendinosos, con fijación secuencial independiente que permite tensionamiento controlado. Esta estrategia proporciona una base estructural estable a nivel de la cabeza del peroné, mejorando la confiabilidad de la reconstrucción posterolateral en lesiones combinadas complejas sin tratamiento estandarizado previo.",
    url: "https://pubmed.ncbi.nlm.nih.gov/42586932/",
  },
    {
    titulo: "Enfoque traslacional en el tratamiento de lesiones del ligamento cruzado posterior: desde estudios anatómicos y biomecánicos fundamentales hasta resultados quirúrgicos validados",
    revista: "The Journal of the American Academy of Orthopaedic Surgeons",
    fecha: "2026 Dec 15",
    tags: ["ligamento cruzado posterior", "reconstrucción doble fascículo", "biomecánica", "landmarks óseos"],
    nuevo: true,
    resumen: "Un programa de investigación de dos décadas estableció landmarks óseos reproducibles para la reconstrucción doble fascículo del ligamento cruzado posterior, integrando estudios biomecánicos robóticos y métodos diagnósticos objetivos, logrando estabilidad comparable a la reconstrucción del ligamento cruzado anterior. Este abordaje anatómicamente fundamentado con protocolos de tensionamiento y rehabilitación validados representa una transformación en el manejo de esta lesión compleja.",
    url: "https://pubmed.ncbi.nlm.nih.gov/42931031/",
  },
    {
    titulo: "Puntuación de indicación de tenodesis extraarticular lateral podría minimizar cirugías innecesarias en reconstrucción primaria del ligamento cruzado anterior",
    revista: "Journal of ISAKOS : joint disorders & orthopaedic sports medicine",
    fecha: "2026 Dec 1",
    tags: ["ligamento cruzado anterior", "tenodesis extraarticular lateral", "fallo de injerto", "escala de indicación quirúrgica"],
    nuevo: true,
    resumen: "Se desarrolló una escala de indicación para tenodesis extraarticular lateral (LET) en reconstrucciones primarias del LCA que identifica candidatos con alto riesgo de fallo del injerto, proyectando prevenir fallas de injerto con un número necesario a tratar de 10, mientras minimiza procedimientos innecesarios. La escala mostró desempeño comparable a criterios establecidos y requiere validación externa antes de su adopción clínica.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43118829/",
  },
    {
    titulo: "Reconstrucción del ligamento cruzado posterior all-inside sin portal posterior mediante sonda de radiofrecuencia personalizada",
    revista: "Arthroscopy techniques",
    fecha: "2026 Dec 3",
    tags: ["ligamento cruzado posterior", "all-inside", "portal anterior", "neurovascular"],
    nuevo: true,
    resumen: "Técnica modificada de reconstrucción all-inside del ligamento cruzado posterior utilizando únicamente portales anteriores, eliminando la necesidad de portal posterior y reduciendo el riesgo neurovascular. Se utiliza una sonda de radiofrecuencia conformada intraoperatoriamente a 70-80° para la preparación anatómica controlada de la entesis tibial.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43134943/",
  },
    {
    titulo: "Estabilidad rotacional de la rodilla después de reconstrucción del ligamento cruzado anterior con o sin augmentación extraarticular lateral - Estudio prospectivo observacional",
    revista: "Journal of orthopaedic case reports",
    fecha: "2026 Dec",
    tags: ["lca", "estabilidad rotatoria", "augmentación extraarticular", "pivot shift"],
    nuevo: true,
    resumen: "La augmentación extraarticular lateral se asoció con menor laxitud rotatoria residual (pivot shift positivo en 12% versus 48%) después de reconstrucción del LCA con injerto de isquiotibiales en pacientes con laxitud preoperatoria grado 3. Los resultados sugieren que la augmentación mejora el control rotacional sin comprometer la estabilidad anterior ni la función temprana.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43144151/",
  },
    {
    titulo: "Reconstrucción del LCA con preservación de remanente mediante 'tensión suspensiva' promueve la maduración precoz del injerto ligamentario",
    revista: "Orthopaedic surgery",
    fecha: "2026 Dec",
    tags: ["LCA", "preservación de remanente", "ligamentización", "túnel femoral"],
    nuevo: true,
    resumen: "La técnica de preservación de remanente del LCA mediante 'tensión suspensiva' demuestra ventajas significativas en la ligamentización precoz del injerto e inhibición del agrandamiento del túnel femoral a los 3 meses postoperatorios, con resultados funcionales clínicos equivalentes a los 6 meses. Esta aproximación optimiza el potencial biológico del remanente ligamentario, mejorando la cicatrización del injerto en fases tempranas.",
    url: "https://pubmed.ncbi.nlm.nih.gov/42870671/",
  },
    {
    titulo: "Reconstrucción del ligamento cruzado anterior suprafisaria con técnica sobre el trocánter en pacientes esqueléticamente inmaduros utilizando autoinjerto de isquiotibiales anclado distalmente",
    revista: "Arthroscopy techniques",
    fecha: "2026 Dec 6",
    tags: ["ligamento cruzado anterior", "pacientes pediátricos", "isquiotibiales", "preservación fisaria"],
    nuevo: true,
    resumen: "Se describe una modificación de la técnica de Marcacci-Zaffagnini que preserva las fisis de crecimiento mediante túneles suprafisarios y tendodesis extra-articular lateral, manteniendo la irrigación e inervación nativa del autoinjerto de isquiotibiales. Esta alternativa biológicamente ventajosa reduce el riesgo de necrosis del injerto y ampliación de túneles en pacientes pediátricos con crecimiento remanente insuficiente para técnicas convencionales.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43151444/",
  },
    {
    titulo: "Reconstrucción del ligamento anterolateral con andamio de tejido bioinductivo",
    revista: "Arthroscopy techniques",
    fecha: "2026 Dec 10",
    tags: ["ligamento anterolateral", "andamio bioinductivo", "reconstrucción ligamentaria", "LCA"],
    nuevo: true,
    resumen: "Se presenta una técnica de reconstrucción del ligamento anterolateral utilizando un andamio bioinductivo, eliminando la necesidad de cosecha de autoinjerto o uso de aloinjerto. Esta alternativa minimamente invasiva permite incorporar la reconstrucción del ligamento anterolateral como procedimiento complementario a la reconstrucción del ligamento cruzado anterior de forma segura y reproducible.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43178123/",
  },
    {
    titulo: "Reparación artroscópica total de desgarro de raíz anterior de menisco lateral mediante ancla de sutura sin nudo",
    revista: "Arthroscopy techniques",
    fecha: "2026 Dec 13",
    tags: ["menisco", "raíz anterior", "ancla de sutura", "artroscopia"],
    nuevo: true,
    resumen: "Se presenta una técnica artroscópica reproducible con ancla de sutura sin nudo para la reparación de desgarros de raíz anterior de menisco lateral, evitando la convergencia de túneles tibiales durante reconstrucciones ligamentarias concurrentes y proporcionando fijación anatómica precisa con estabilidad biomecánica inicial robusta.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43182409/",
  },
    {
    titulo: "Reconstrucción del ligamento cruzado anterior revisional: marco de decisión basado en evidencia para cirugía escalonada, manejo de túneles, aumentos laterales y osteotomía",
    revista: "Knee surgery & related research",
    fecha: "2026 Dec 8",
    tags: ["LCA revisional", "manejo de túneles", "aumentación lateral", "osteotomía"],
    nuevo: true,
    resumen: "Se presenta un marco de decisión integrado para la reconstrucción revisional del LCA que considera el estado del túnel, la inestabilidad rotacional y la morfología ósea, donde la aumentación lateral extraarticular se asoció con reducción del 54% en fallo general y 68% en pivot shift postoperatorio, aunque el beneficio universal no está demostrado en poblaciones no seleccionadas.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43155857/",
  },
    {
    titulo: "La adición de tenodesis posterolateral en lesiones aisladas de LCP y asociadas a lesión Fanelli tipo A de la esquina posterolateral disminuye la inestabilidad rotatoria: estudio biomecánico en rodillas humanas de cadáver",
    revista: "Orthopaedic Journal of Sports Medicine",
    fecha: "2026",
    tags: ["LCP", "tenodesis posterolateral", "biomecánica", "esquina posterolateral"],
    nuevo: true,
    resumen: "En 24 rodillas de cadáver, seccionar el LCP aumentó la traslación posterior y la rotación externa, y más aún con lesión asociada de la esquina posterolateral. La reconstrucción monobanda o doble banda sola dejó rotación residual en la lesión combinada. Al sumar la tenodesis posterolateral, la rotación externa y la traslación posterior quedaron sin diferencia con la rodilla intacta. Es un modelo de cadáver con injertos porcinos y faltan estudios clínicos.",
    url: "https://doi.org/10.1177/23259671261442599",
  },
    {
    titulo: "Selección de autoinjerto para reconstrucción anatómica de ligamentos laterales del tobillo en inestabilidad crónica: revisión sistemática",
    revista: "Foot & ankle specialist",
    fecha: "2027 Jan",
    tags: ["inestabilidad de tobillo", "autoinjerto", "reconstrucción ligamentaria", "tendones peroneos"],
    nuevo: true,
    resumen: "Los tendones peroneos demostraron resultados superiores en medidas de resultado reportadas por pacientes y evaluaciones radiográficas con las tasas de complicaciones más bajas, aunque sin significancia estadística. Los autoinjertos con sitios de cosecha distal, como gracilis u oseo-tendón rotuliano-oseo, presentan mayor riesgo de lesiones relacionadas con la cosecha y lesiones nerviosas comparado con otros autoinjertos.",
    url: "https://pubmed.ncbi.nlm.nih.gov/40598977/",
  },
    {
    titulo: "Consenso formal EU-Asiático 2026 sobre el manejo de lesiones de rampa y roturas radiales del menisco: iniciativa ESSKA-APKASS. Parte I. Lesiones de rampa",
    revista: "Knee surgery, sports traumatology, arthroscopy : official journal of the ESSKA",
    fecha: "2026 Dec 21",
    tags: ["lesiones de rampa", "menisco medial", "LCA", "artroscopia"],
    nuevo: true,
    resumen: "Las lesiones de rampa son roturas longitudinales del cuerno posterointerno del menisco medial frecuentemente asociadas a lesiones del LCA, siendo diagnosticadas más precisamente mediante exploración artroscópica sistemática del compartimento posteromedial; las lesiones inestables ≥15 mm requieren reparación, aunque no existe una técnica superior demostrada.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43219253/",
  },
    {
    titulo: "Incremento en el uso de procedimientos extra-articulares laterales en reconstrucción primaria de ligamento cruzado anterior en pacientes pediátricos y adolescentes se asocia con reducción de revisiones quirúrgicas a 5 años",
    revista: "Arthroscopy : the journal of arthroscopic & related surgery : official publication of the Arthroscopy Association of North America and the International Arthroscopy Association",
    fecha: "2026 Dec 23",
    tags: ["LCA", "procedimientos extra-articulares", "pediátricos", "revisión quirúrgica"],
    nuevo: true,
    resumen: "El uso de procedimientos extra-articulares laterales como aumentación en reconstrucción de LCA primario en pacientes pediátricos aumentó significativamente (de <0,5% en 2016 a 6,9% en 2023) y se asoció con menor tasa de revisión de injerto a 5 años, aunque con mayor riesgo de reoperación por rigidez de rodilla.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43234749/",
  },
    {
    titulo: "Resultados clínicos de la reconstrucción combinada del ligamento cruzado anterior y colateral medial mediante autoinjertos de tendón cuadricipital e isquiotibial: Serie de casos retrospectiva con seguimiento mínimo de 2 años",
    revista: "The Knee",
    fecha: "2026 Dec 24",
    tags: ["LCA", "LCM", "autoinjertos", "estabilidad articular"],
    nuevo: true,
    resumen: "La reconstrucción simultánea de LCA y LCM con autoinjerto de tendón cuadricipital e isquiotibial produjo mejora significativa en la estabilidad anterolateral, medial y anteromedial rotacional, con ausencia de rupturas de injerto y resultados funcionales favorables a los 42 meses de seguimiento medio.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43240441/",
  },
    {
    titulo: "Fracturas de Segond como predictor de inestabilidad rotacional residual después de reconstrucción del ligamento cruzado anterior: consideraciones para procedimientos extra-articulares laterales",
    revista: "Arthroscopy : the journal of arthroscopic & related surgery : official publication of the Arthroscopy Association of North America and the International Arthroscopy Association",
    fecha: "2026 Dec 17",
    tags: ["ligamento cruzado anterior", "fractura de Segond", "inestabilidad rotacional", "procedimientos extra-articulares"],
    nuevo: true,
    resumen: "Las fracturas de Segond constituyen un indicador radiográfico directo de trauma extra-articular y pueden predecir inestabilidad rotacional residual persistente a pesar de una reconstrucción del LCA bien ejecutada. Este hallazgo sugiere la necesidad de considerar procedimientos de estabilización extra-articular lateral, como reconstrucción del ligamento anterolateral o tendodesis extra-articular lateral, en el momento de la reconstrucción primaria del LCA.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43202394/",
  },
    {
    titulo: "Enfoque traslacional en el tratamiento de lesiones del ligamento cruzado posterior: desde estudios anatómicos y biomecánicos fundamentales hasta resultados quirúrgicos validados",
    revista: "The Journal of the American Academy of Orthopaedic Surgeons",
    fecha: "2026 Dec 15",
    tags: ["ligamento cruzado posterior", "reconstrucción doble fascículo", "biomecánica", "estabilidad articular"],
    nuevo: true,
    resumen: "Un programa de investigación de dos décadas integró estudios cadavéricos, pruebas biomecánicas robóticas y métodos diagnósticos objetivos para desarrollar una reconstrucción doble fascículo anatómicamente fundamentada del ligamento cruzado posterior, logrando restauración de estabilidad comparable a la del ligamento cruzado anterior. Esta aproximación traslacional transformó el manejo de esta lesión desafiante mediante conocimiento cuantitativo de la anatomía, optimización de técnicas de fijación y protocolos de rehabilitación validados.",
    url: "https://pubmed.ncbi.nlm.nih.gov/42931031/",
  },
    {
    titulo: "Rodillas con lesión de LCA y lesiones de rampa meniscal medial inestables presentan mayor laxitud anterior preoperatoria que aquellas con meniscos íntegros, pero laxitud comparable después de la reconstrucción con reparación de rampa",
    revista: "Journal of experimental orthopaedics",
    fecha: "2026 Oct",
    tags: ["LCA", "lesión de rampa meniscal", "laxitud anterior", "reconstrucción"],
    nuevo: true,
    resumen: "Las rodillas con lesión de ligamento cruzado anterior (LCA) asociadas a lesiones de rampa meniscal inestable muestran mayor laxitud anterior preoperatoria en comparación con rodillas sin lesión meniscal; sin embargo, después de la reconstrucción del LCA con reparación concomitante de la rampa, la estabilidad anterior postoperatoria es comparable entre ambos grupos.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43208701/",
  },
    {
    titulo: "Buenos resultados a medio plazo de la reconstrucción del ligamento cruzado anterior combinada con artroplastia unicompartimental de rodilla",
    revista: "Journal of experimental orthopaedics",
    fecha: "2026 Oct",
    tags: ["LCA", "artroplastia unicompartimental", "rodilla", "isquiotibiales"],
    nuevo: true,
    resumen: "La combinación de reconstrucción del LCA con artroplastia unicompartimental de rodilla mediante autoinjerto de isquiotibiales mostró supervivencia del implante del 82% a 12 años con mejora significativa en escalas funcionales y satisfacción del paciente, constituyendo una opción válida en pacientes seleccionados adecuadamente.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43208709/",
  },
    {
    titulo: "El aumento extraarticular lateral se asocia con menor tasa de ruptura del injerto tras reconstrucción primaria del LCA en jugadores de rugby: Estudio de cohorte retrospectivo de 742 rodillas",
    revista: "Knee surgery, sports traumatology, arthroscopy : official journal of the ESSKA",
    fecha: "2026 Dec 19",
    tags: ["LCA", "aumento extraarticular", "rugby", "ruptura del injerto"],
    nuevo: true,
    resumen: "En jugadores de rugby, la reconstrucción del ligamento cruzado anterior combinada con un procedimiento extraarticular lateral (reconstrucción del ligamento anterolateral o tenodesis de Lemaire modificada) se asoció con menores tasas de ruptura del injerto (4,7% vs. 15,9% a 8 años) y reintervención (6,4% vs. 11,9%) comparado con reconstrucción aislada. Este beneficio persistió en análisis restringidos a la era quirúrgica contemporánea y a injertos de isquiotibiales.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43216149/",
  },
    {
    titulo: "Meniscectomía medial se asocia con estrategia de aterrizaje diferenciada comparada con reparación meniscal medial o ausencia de procedimiento meniscal después de reconstrucción de ligamento cruzado anterior",
    revista: "Knee surgery, sports traumatology, arthroscopy : official journal of the ESSKA",
    fecha: "2026 Dec 19",
    tags: ["LCA", "meniscectomía medial", "biomecánica de aterrizaje", "reconstrucción ligamentaria"],
    nuevo: true,
    resumen: "A los 6 meses post-reconstrucción de LCA con ALL, la meniscectomía medial genera mayor contribución relativa de rodilla durante el aterrizaje en salto comparada con reparación o sin procedimiento meniscal, sin diferencias significativas entre estos últimos dos grupos. Este patrón biomecánico diferenciado podría tener implicancias en la rehabilitación y evaluación de retorno al deporte, aunque requiere confirmación de su relevancia clínica.",
    url: "https://pubmed.ncbi.nlm.nih.gov/43216142/",
  },
  // AGENTE: agregar nuevos papers arriba de esta línea
];

/* Orden de los papers: por fecha de publicación, los más recientes primero.
   Lee año, mes y día del campo "fecha" (acepta "2026 Dec 19", "Nov 2025", "Ene 2025", "2025"...).
   Si dos papers tienen la misma fecha, va primero el que se aprobó más tarde. */
const MESES_FECHA = { ene: 1, jan: 1, feb: 2, mar: 3, abr: 4, apr: 4, may: 5, jun: 6, jul: 7, ago: 8, aug: 8, sep: 9, set: 9, oct: 10, nov: 11, dic: 12, dec: 12 };
function claveFecha(f) {
  const s = String(f || "").toLowerCase();
  const y = s.match(/\b(19|20)\d{2}\b/);
  if (!y) return 0;
  let m = 0;
  for (const w of s.match(/[a-záéíóú]+/g) || []) {
    if (MESES_FECHA[w.slice(0, 3)]) { m = MESES_FECHA[w.slice(0, 3)]; break; }
  }
  const d = s.replace(y[0], "").match(/\b([0-3]?\d)\b/);
  return Number(y[0]) * 10000 + m * 100 + (d ? Math.min(Number(d[1]), 31) : 0);
}
const PAPERS_ORDENADOS = PAPERS.map((p, i) => ({ p, i }))
  .sort((a, b) => claveFecha(b.p.fecha) - claveFecha(a.p.fecha) || b.i - a.i)
  .map((x) => x.p);


/* ───────── Ilustraciones: láminas técnicas planas (SVG propio, sin derechos de autor) ───────── */

function PlateBase({ children, w = 320, h = 200, label }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="gi-plate">
      <defs>
        <pattern id="gi-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke={C.line} strokeWidth="0.8" />
        </pattern>
        <pattern id="gi-grid-big" width="100" height="100" patternUnits="userSpaceOnUse">
          <path d="M100 0H0V100" fill="none" stroke={C.lineDeep} strokeWidth="1.1" />
        </pattern>
      </defs>
      <rect width={w} height={h} fill={C.drape} />
      <rect width={w} height={h} fill="url(#gi-grid)" />
      <rect width={w} height={h} fill="url(#gi-grid-big)" />
      {children}
    </svg>
  );
}

function Dim({ x1, y1, x2, y2, label, lx, ly, anchor = "middle" }) {
  const vertical = x1 === x2;
  const t = 4;
  return (
    <g stroke={C.violet} strokeWidth="1.4" fill="none" strokeLinecap="round">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {vertical ? (
        <>
          <line x1={x1 - t} y1={y1} x2={x1 + t} y2={y1} />
          <line x1={x2 - t} y1={y2} x2={x2 + t} y2={y2} />
        </>
      ) : (
        <>
          <line x1={x1} y1={y1 - t} x2={x1} y2={y1 + t} />
          <line x1={x2} y1={y2 - t} x2={x2} y2={y2 + t} />
        </>
      )}
      {label && (
        <text x={lx} y={ly} textAnchor={anchor} fill={C.violet} stroke="none" fontSize="12" fontWeight="700" fontFamily="'Bricolage Grotesque',sans-serif">
          {label}
        </text>
      )}
    </g>
  );
}

function Whip({ x, y, w, h, dir = 1 }) {
  // puntos de sutura en "whipstitch" sobre el extremo del tendón
  const n = 6;
  const step = w / n;
  let d = `M${x} ${y}`;
  for (let i = 0; i < n; i++) {
    const x0 = x + i * step * dir;
    d += ` L${x0 + step * 0.5 * dir} ${y + h} L${x0 + step * dir} ${y}`;
  }
  return <path d={d} fill="none" stroke={C.suture} strokeWidth="1.6" strokeLinejoin="round" />;
}

function fibers(x, y, w, h, count) {
  return Array.from({ length: count }).map((_, i) => (
    <line key={i} x1={x} x2={x + w} y1={y + ((i + 1) * h) / (count + 1)} y2={y + ((i + 1) * h) / (count + 1)} stroke={C.tendonShade} strokeWidth="0.9" opacity="0.7" />
  ));
}

function PlateBTB() {
  return (
    <PlateBase label="Esquema de injerto hueso-tendón-hueso con tacos óseos en ambos extremos">
      <rect x="92" y="89" width="136" height="22" rx="3" fill={C.tendon} stroke={C.tendonShade} strokeWidth="1.2" />
      {fibers(92, 89, 136, 22, 3)}
      <path d="M38 83 L96 88 L96 112 L38 117 Z" fill={C.bone} stroke={C.boneShade} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M282 83 L224 88 L224 112 L282 117 Z" fill={C.bone} stroke={C.boneShade} strokeWidth="1.4" strokeLinejoin="round" />
      {[[52, 95], [66, 103], [80, 94], [60, 108], [250, 96], [264, 104], [238, 94], [270, 94]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.5" fill={C.boneShade} />
      ))}
      <circle cx="50" cy="100" r="3.4" fill={C.drape} stroke={C.boneShade} />
      <circle cx="270" cy="100" r="3.4" fill={C.drape} stroke={C.boneShade} />
      <path d="M50 100 C40 90 30 88 20 92 M50 100 C40 110 30 112 20 108" fill="none" stroke={C.suture} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M270 100 C280 90 290 88 300 92 M270 100 C280 110 290 112 300 108" fill="none" stroke={C.suture} strokeWidth="1.6" strokeLinecap="round" />
      <Dim x1={38} y1={140} x2={96} y2={140} label="25 mm" lx={67} ly={158} />
      <Dim x1={20} y1={83} x2={20} y2={117} label="9–10" lx={20} ly={74} />
      <text x="160" y="146" textAnchor="middle" fontSize="11" fill={C.inkSoft} fontFamily="'Schibsted Grotesk',sans-serif">tendón rotuliano</text>
    </PlateBase>
  );
}

function PlateHamstring() {
  return (
    <PlateBase label="Esquema de injerto de isquiotibiales cuádruple con botón cortical y suturas de tracción">
      {/* botón cortical */}
      <rect x="40" y="88" width="14" height="40" rx="7" fill={C.steel} stroke={C.steelDark} strokeWidth="1.4" transform="rotate(0)" />
      <circle cx="47" cy="98" r="2.6" fill={C.drape} />
      <circle cx="47" cy="118" r="2.6" fill={C.drape} />
      {/* lazo */}
      <path d="M54 98 C78 90 96 90 112 96 M54 118 C78 126 96 126 112 120" fill="none" stroke={C.suture} strokeWidth="1.8" strokeLinecap="round" />
      {/* injerto doblado */}
      <path d="M112 96 C102 96 102 120 112 120 L238 120 L238 96 Z" fill={C.tendon} stroke={C.tendonShade} strokeWidth="1.4" strokeLinejoin="round" />
      {[102, 108, 114].map((y) => (
        <line key={y} x1="112" x2="238" y1={y} y2={y} stroke={C.tendonShade} strokeWidth="0.9" opacity="0.7" />
      ))}
      <Whip x={206} y={96} w={36} h={24} />
      <path d="M242 100 L282 96 M242 108 L284 108 M242 116 L282 120" stroke={C.suture} strokeWidth="1.6" strokeLinecap="round" fill="none" />
      {/* corte transversal */}
      <circle cx="262" cy="160" r="18" fill={C.tendon} stroke={C.tendonShade} strokeWidth="1.4" />
      {[[254, 152], [270, 152], [254, 168], [270, 168]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="6.5" fill={C.tendonLight} stroke={C.tendonShade} strokeWidth="0.9" />
      ))}
      <Dim x1={236} y1={160} x2={288} y2={160} />
      <text x="212" y="164" textAnchor="end" fill={C.violet} fontSize="12" fontWeight="700" fontFamily="'Bricolage Grotesque',sans-serif">calibrar Ø</text>
      <text x="47" y="150" textAnchor="middle" fontSize="11" fill={C.inkSoft} fontFamily="'Schibsted Grotesk',sans-serif">botón</text>
    </PlateBase>
  );
}

function PlateQuad() {
  return (
    <PlateBase label="Esquema de tendón cuadricipital en cinta con extremo afinado">
      <path d="M44 80 L206 88 L276 96 L276 104 L206 112 L44 120 Z" fill={C.tendon} stroke={C.tendonShade} strokeWidth="1.4" strokeLinejoin="round" />
      {fibers(44, 82, 232, 36, 4)}
      <rect x="30" y="78" width="30" height="44" rx="6" fill="none" stroke={C.violet} strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="45" y="140" textAnchor="middle" fill={C.violet} fontSize="11" fontWeight="700" fontFamily="'Bricolage Grotesque',sans-serif">taco óseo</text>
      <text x="45" y="153" textAnchor="middle" fill={C.violet} fontSize="11" fontFamily="'Schibsted Grotesk',sans-serif">(opcional)</text>
      <Whip x={236} y={95} w={34} h={10} />
      <path d="M276 100 L300 96 M276 100 L302 104" stroke={C.suture} strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <Dim x1={110} y1={60} x2={110} y2={140} />
      <text x="124" y="64" fill={C.violet} fontSize="12" fontWeight="700" fontFamily="'Bricolage Grotesque',sans-serif">ancho</text>
    </PlateBase>
  );
}

function PlateAllo() {
  const f = "'Bricolage Grotesque',sans-serif";
  const fan = Array.from({ length: 11 }).map((_, i) => {
    const t = (i - 5) / 5;
    return `M104 ${100 + t * 5} C150 ${100 + t * 12} 220 ${100 + t * 40} ${288 + (i % 3)} ${100 + t * 56}`;
  });
  return (
    <PlateBase label="Esquema de aloinjerto de tendón de Aquiles: taco óseo de calcáneo pequeño y tendón que se abre en abanico, mucho más ancho que el hueso">
      {/* tendón abierto: cuello angosto que se ensancha */}
      <path d="M62 91 L100 93 C150 90 214 62 290 40 C294 70 292 130 290 160 C214 138 150 110 100 107 L62 109 Z" fill={C.tendon} stroke={C.tendonShade} strokeWidth="1.4" strokeLinejoin="round" />
      {fan.map((d, i) => <path key={i} d={d} fill="none" stroke={C.tendonShade} strokeWidth="0.9" opacity="0.7" />)}
      {/* taco óseo de calcáneo, pequeño */}
      <path d="M20 94 C20 86 28 84 40 84 L64 86 L64 114 L40 116 C28 116 20 114 20 106 Z" fill={C.bone} stroke={C.boneShade} strokeWidth="1.4" strokeLinejoin="round" />
      {[[30, 96], [42, 104], [34, 108], [52, 94], [54, 108], [46, 90]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.5" fill={C.boneShade} />
      ))}
      <text x="42" y="138" textAnchor="middle" fill={C.violet} fontSize="11" fontWeight="700" fontFamily={f}>calcáneo</text>
      <text x="42" y="151" textAnchor="middle" fill={C.violet} fontSize="11" fontFamily="'Schibsted Grotesk',sans-serif">(pequeño)</text>
      <text x="196" y="40" textAnchor="middle" fill={C.violet} fontSize="12" fontWeight="700" fontFamily={f}>tendón de Aquiles abierto</text>
      <text x="200" y="176" textAnchor="middle" fontSize="11" fill={C.inkSoft} fontFamily="'Schibsted Grotesk',sans-serif">se ensancha en abanico:</text>
      <text x="200" y="189" textAnchor="middle" fontSize="11" fill={C.inkSoft} fontFamily="'Schibsted Grotesk',sans-serif">mucho más ancho que el hueso</text>
    </PlateBase>
  );
}

function PlateTape() {
  return (
    <PlateBase label="Esquema de cinta de sutura fijada con dos anclas">
      {[70, 250].map((x) => (
        <g key={x}>
          <rect x={x - 9} y="102" width="18" height="62" rx="4" fill={C.steel} stroke={C.steelDark} strokeWidth="1.4" />
          {[110, 120, 130, 140, 150].map((y) => (
            <line key={y} x1={x - 9} x2={x + 9} y1={y} y2={y - 5} stroke={C.steelDark} strokeWidth="1" />
          ))}
          <ellipse cx={x} cy="96" rx="13" ry="9" fill="none" stroke={C.steelDark} strokeWidth="2.2" />
        </g>
      ))}
      <path d="M70 90 C110 54 210 54 250 90" fill="none" stroke={C.suture} strokeWidth="12" strokeLinecap="round" opacity="0.9" />
      <path d="M70 90 C110 54 210 54 250 90" fill="none" stroke="#ffffff" strokeWidth="1.2" strokeDasharray="5 5" strokeLinecap="round" opacity="0.7" />
      <text x="160" y="46" textAnchor="middle" fill={C.violet} fontSize="12" fontWeight="700" fontFamily="'Bricolage Grotesque',sans-serif">cinta de sutura</text>
      <text x="70" y="182" textAnchor="middle" fontSize="11" fill={C.inkSoft} fontFamily="'Schibsted Grotesk',sans-serif">ancla</text>
      <text x="250" y="182" textAnchor="middle" fontSize="11" fill={C.inkSoft} fontFamily="'Schibsted Grotesk',sans-serif">ancla</text>
    </PlateBase>
  );
}

function PlateRemnant() {
  const cx = 160, cy = 100;
  return (
    <PlateBase label="Corte de la meseta tibial con el túnel, el injerto y el remanente del LCA preservado">
      <ellipse cx={cx} cy={cy} rx="118" ry="78" fill={C.bone} stroke={C.boneShade} strokeWidth="1.6" />
      {[[70, 70], [96, 140], [230, 60], [250, 124], [120, 52], [200, 148], [60, 112], [270, 96]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.8" fill={C.boneShade} />
      ))}
      <circle cx={cx} cy={cy} r="34" fill={C.ink} opacity="0.85" />
      {/* remanente */}
      {Array.from({ length: 22 }).map((_, i) => {
        const a = (i / 22) * Math.PI * 2;
        const r1 = 34, r2 = 46 + (i % 3) * 3;
        return <line key={i} x1={cx + Math.cos(a) * r1} y1={cy + Math.sin(a) * r1} x2={cx + Math.cos(a) * r2} y2={cy + Math.sin(a) * r2} stroke={C.tendonShade} strokeWidth="2" strokeLinecap="round" />;
      })}
      <circle cx={cx} cy={cy} r="22" fill={C.tendon} stroke={C.tendonShade} strokeWidth="1.6" />
      {[[152, 92], [168, 92], [152, 108], [168, 108]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6.6" fill={C.tendonLight} stroke={C.tendonShade} strokeWidth="0.9" />
      ))}
      <path d="M215 52 L190 76" stroke={C.violet} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <text x="218" y="48" fill={C.violet} fontSize="12" fontWeight="700" fontFamily="'Bricolage Grotesque',sans-serif">remanente</text>
      <path d="M105 160 L145 122" stroke={C.violet} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <text x="62" y="172" fill={C.violet} fontSize="12" fontWeight="700" fontFamily="'Bricolage Grotesque',sans-serif">injerto</text>
    </PlateBase>
  );
}

function PlateRectus() {
  return (
    <PlateBase label="Esquema del tendón del recto anterior con su vientre muscular, para ligamento cruzado posterior">
      <path d="M22 100 C34 70 80 66 118 82 L180 94 L292 97 L292 103 L180 106 L118 118 C80 134 34 130 22 100 Z" fill="#CF9A87" stroke="#A8705E" strokeWidth="1.4" strokeLinejoin="round" />
      {[84, 92, 100, 108, 116].map((y, i) => (
        <path key={i} d={`M${34 + i * 2} ${y} C70 ${y - 4} 100 ${y} 126 ${y < 100 ? 90 : y > 100 ? 110 : 100}`} fill="none" stroke="#A8705E" strokeWidth="0.9" opacity="0.7" />
      ))}
      <path d="M118 82 L180 94 L292 97 L292 103 L180 106 L118 118 Z" fill={C.tendon} stroke={C.tendonShade} strokeWidth="1.4" strokeLinejoin="round" />
      <Whip x={252} y={96} w={34} h={8} />
      <text x="70" y="56" textAnchor="middle" fill={C.violet} fontSize="12" fontWeight="700" fontFamily="'Bricolage Grotesque',sans-serif">vientre muscular</text>
      <text x="230" y="82" textAnchor="middle" fill={C.violet} fontSize="12" fontWeight="700" fontFamily="'Bricolage Grotesque',sans-serif">tendón</text>
      <Dim x1={118} y1={150} x2={292} y2={150} label="longitud disponible" lx={205} ly={168} />
    </PlateBase>
  );
}

function KneeBase({ children, side }) {
  return (
    <PlateBase label={`Esquema de rodilla, vista ${side}`}>
      {/* fémur */}
      <path d="M128 6 L168 6 L176 56 C196 62 198 92 178 104 C166 111 134 111 122 104 C102 92 104 62 124 56 Z" fill={C.bone} stroke={C.boneShade} strokeWidth="1.6" strokeLinejoin="round" />
      {/* tibia */}
      <path d="M116 120 L184 120 L176 150 L172 194 L132 194 L128 150 Z" fill={C.bone} stroke={C.boneShade} strokeWidth="1.6" strokeLinejoin="round" />
      {/* peroné */}
      <path d="M196 128 C206 126 212 134 210 144 L204 194 L192 194 L192 146 Z" fill={C.bone} stroke={C.boneShade} strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="118" y1="113" x2="182" y2="113" stroke={C.drape} strokeWidth="5" />
      <text x="60" y="40" fontSize="11" fill={C.inkSoft} fontFamily="'Schibsted Grotesk',sans-serif">fémur</text>
      <text x="62" y="170" fontSize="11" fill={C.inkSoft} fontFamily="'Schibsted Grotesk',sans-serif">tibia</text>
      {side === "lateral" && <text x="214" y="188" fontSize="11" fill={C.inkSoft} fontFamily="'Schibsted Grotesk',sans-serif">peroné</text>}
      {children}
    </PlateBase>
  );
}

function Anchor({ x, y }) {
  return <circle cx={x} cy={y} r="4.4" fill={C.steel} stroke={C.steelDark} strokeWidth="1.4" />;
}

function PlateKneeLateral() {
  return (
    <KneeBase side="lateral">
      <path d="M176 84 C192 92 204 108 203 134" fill="none" stroke={C.violet} strokeWidth="5" strokeLinecap="round" />
      <path d="M203 138 C196 150 186 156 176 160" fill="none" stroke={C.violet} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 7" />
      <Anchor x={176} y={84} />
      <Anchor x={203} y={136} />
      <Anchor x={176} y={160} />
      <text x="214" y="82" fontSize="12" fontWeight="700" fill={C.violet} fontFamily="'Bricolage Grotesque',sans-serif">epicóndilo</text>
      <text x="220" y="128" fontSize="12" fontWeight="700" fill={C.violet} fontFamily="'Bricolage Grotesque',sans-serif">cabeza del</text>
      <text x="220" y="142" fontSize="12" fontWeight="700" fill={C.violet} fontFamily="'Bricolage Grotesque',sans-serif">peroné</text>
    </KneeBase>
  );
}

function PlateKneeLemaire() {
  return (
    <KneeBase side="lateral">
      <path d="M180 80 C206 92 206 108 190 118 C184 124 180 130 178 138" fill="none" stroke={C.violet} strokeWidth="5" strokeLinecap="round" />
      <Anchor x={180} y={80} />
      <Anchor x={178} y={140} />
      <text x="216" y="78" fontSize="12" fontWeight="700" fill={C.violet} fontFamily="'Bricolage Grotesque',sans-serif">fémur lateral</text>
      <text x="216" y="118" fontSize="12" fontWeight="700" fill={C.violet} fontFamily="'Bricolage Grotesque',sans-serif">tubérculo</text>
      <text x="216" y="132" fontSize="12" fontWeight="700" fill={C.violet} fontFamily="'Bricolage Grotesque',sans-serif">de Gerdy</text>
    </KneeBase>
  );
}

function PlateKneeMedial() {
  return (
    <KneeBase side="medial">
      <path d="M124 84 C112 110 112 140 126 176" fill="none" stroke={C.violet} strokeWidth="5" strokeLinecap="round" />
      <path d="M124 90 C132 104 134 116 134 126" fill="none" stroke={C.violet} strokeWidth="3.4" strokeLinecap="round" strokeDasharray="1 7" />
      <Anchor x={124} y={84} />
      <Anchor x={134} y={126} />
      <Anchor x={126} y={176} />
      <text x="20" y="80" fontSize="12" fontWeight="700" fill={C.violet} fontFamily="'Bricolage Grotesque',sans-serif">colateral interno</text>
    </KneeBase>
  );
}

function PlateTenodesisLCP() {
  const f = "'Bricolage Grotesque',sans-serif";
  return (
    <PlateBase label="Esquema lateral de rodilla: injerto de LCP y tenodesis posterolateral que pasa por detrás del cóndilo femoral lateral y se fija en la cortical lateral del fémur">
      {/* fémur */}
      <path d="M118 6 L170 6 L176 40 C198 52 200 94 172 106 C150 114 118 110 108 90 C98 68 108 50 122 42 Z" fill={C.bone} stroke={C.boneShade} strokeWidth="1.6" strokeLinejoin="round" />
      {/* tibia */}
      <path d="M104 124 L192 124 L184 152 L178 194 L128 194 L122 152 Z" fill={C.bone} stroke={C.boneShade} strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="106" y1="115" x2="190" y2="115" stroke={C.drape} strokeWidth="5" />
      {/* túnel tibial común (oblicuo, de anterior a posterior) */}
      <line x1="128" y1="166" x2="178" y2="130" stroke={C.drape} strokeWidth="9" strokeLinecap="round" />
      <line x1="128" y1="166" x2="178" y2="130" stroke={C.boneShade} strokeWidth="1.2" strokeDasharray="3 4" />
      {/* injerto de LCP: del túnel tibial al túnel femoral (cara medial de la escotadura) */}
      <path d="M176 130 C176 116 160 104 142 90" fill="none" stroke={C.tendonShade} strokeWidth="7" strokeLinecap="round" />
      <path d="M176 130 C176 116 160 104 142 90" fill="none" stroke={C.tendon} strokeWidth="4.4" strokeLinecap="round" />
      {/* tenodesis: sale del túnel tibial, pasa por detrás del cóndilo lateral (over-the-top) y baja a la cortical lateral */}
      <path d="M180 130 C204 120 212 96 206 74 C202 58 178 54 156 66" fill="none" stroke={C.violet} strokeWidth="4.4" strokeLinecap="round" />
      {/* grapa en cortical lateral */}
      <path d="M150 60 L150 72 L158 72 L158 60" fill="none" stroke={C.steelDark} strokeWidth="2.4" strokeLinejoin="round" />
      {/* epicóndilo lateral */}
      <circle cx="166" cy="82" r="2.6" fill={C.ink} />
      <line x1="166" y1="82" x2="166" y2="104" stroke={C.ink} strokeWidth="0.9" />
      <text x="214" y="22" fontSize="11" fill={C.ink} fontFamily="'Schibsted Grotesk',sans-serif">● epicóndilo lateral</text>
      <text x="216" y="58" fontSize="12" fontWeight="700" fill={C.violet} fontFamily={f}>tenodesis</text>
      <text x="216" y="72" fontSize="11" fontWeight="600" fill={C.violet} fontFamily={f}>over-the-top</text>
      <text x="214" y="40" fontSize="11" fontWeight="600" fill={C.steelDark} fontFamily={f}>grapa lateral</text>
      <line x1="212" y1="40" x2="160" y2="62" stroke={C.steelDark} strokeWidth="0.9" />
      <text x="14" y="84" fontSize="12" fontWeight="700" fill="#8A6D2F" fontFamily={f}>injerto de LCP</text>
      <line x1="62" y1="88" x2="140" y2="92" stroke="#8A6D2F" strokeWidth="0.9" />
      <text x="14" y="176" fontSize="11" fill={C.inkSoft} fontFamily="'Schibsted Grotesk',sans-serif">túnel tibial</text>
      <text x="14" y="189" fontSize="11" fill={C.inkSoft} fontFamily="'Schibsted Grotesk',sans-serif">común</text>
      <text x="14" y="30" fontSize="11" fill={C.inkSoft} fontFamily="'Schibsted Grotesk',sans-serif">fémur</text>
      <text x="232" y="190" fontSize="10" fill={C.inkSoft} fontFamily="'Schibsted Grotesk',sans-serif">vista lateral</text>
    </PlateBase>
  );
}

function PlateFootprint({ compact = false }) {
  // pared lateral de la escotadura (rodilla derecha, flexión 90°, vista desde medial): anterior a la izquierda, posterior a la derecha
  const g = (x, y) => [x * 0.74 + 8, y * 0.88 + 24];
  const gp = (x, y) => g(x, y).map((n) => n.toFixed(1)).join(" ");
  const outline = "M36 84 C60 52 130 36 200 36 C252 36 288 62 292 108 C296 156 262 188 214 190 C150 192 84 182 56 150 C40 130 30 104 36 84 Z";
  const cart = "M196 36 C252 36 288 62 292 108 C296 156 262 188 214 190 L206 189 C232 176 248 156 250 124 C252 96 238 62 196 38 Z";
  const ridge = "M178 44 C187 90 184 140 192 184";
  const lab = { fontFamily: "'Inter',sans-serif", fontSize: 10.5, fontWeight: 600, fill: "#0B2239", stroke: "#fff", strokeWidth: 3, paintOrder: "stroke", strokeLinejoin: "round" };
  const lead = { fill: "none", stroke: "#0B2239", strokeWidth: 0.9, strokeLinecap: "round" };
  return (
    <svg viewBox={compact ? "0 0 320 206" : "0 0 320 398"} className="gi-plate" role="img" aria-label="Ilustración de la pared lateral de la escotadura intercondílea de una rodilla derecha a 90° de flexión, con la huella femoral del LCA dividida en haz anteromedial y posterolateral, la cresta residente, la cresta bifurcada y el cartílago del borde posterior">
      <defs>
        <linearGradient id="fp-drape" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#B9CEE4" /><stop offset="1" stopColor="#8FAACA" /></linearGradient>
        <pattern id="fp-weave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0.5H5M0.5 0V5" stroke="#5E7FA6" strokeWidth="0.5" opacity="0.28" /></pattern>
        <radialGradient id="fp-bone" cx="0.42" cy="0.45" r="0.75"><stop offset="0" stopColor="#EEE0C6" /><stop offset="0.6" stopColor="#DCC7A2" /><stop offset="1" stopColor="#B99F77" /></radialGradient>
        <radialGradient id="fp-pink" cx="0.5" cy="0.8" r="0.6"><stop offset="0" stopColor="#D98B7E" stopOpacity="0.38" /><stop offset="1" stopColor="#D98B7E" stopOpacity="0" /></radialGradient>
        <linearGradient id="fp-cart" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8F0F5" /><stop offset="0.5" stopColor="#F7FAFC" /><stop offset="1" stopColor="#CBDBE5" /></linearGradient>
        <linearGradient id="fp-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8C7452" /><stop offset="1" stopColor="#B9A27A" stopOpacity="0" /></linearGradient>
        <filter id="fp-bump" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="3" seed="7" result="n" />
          <feDiffuseLighting in="n" surfaceScale="2.6" diffuseConstant="1.05" lightingColor="#ffffff"><feDistantLight azimuth="235" elevation="52" /></feDiffuseLighting>
        </filter>
        <filter id="fp-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" /></filter>
        <filter id="fp-blur1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.2" /></filter>
        <clipPath id="fp-clip"><path d={outline} /></clipPath>
        <clipPath id="fp-oval"><ellipse cx="220" cy="114" rx="17" ry="46" transform="rotate(-8 220 114)" /></clipPath>
        <clipPath id="fp-am"><rect x="190" y="60" width="70" height="55" transform="rotate(-8 220 114)" /></clipPath>
        <clipPath id="fp-pl"><rect x="190" y="115" width="70" height="60" transform="rotate(-8 220 114)" /></clipPath>
      </defs>

      <rect width="320" height="398" fill="url(#fp-drape)" />
      <rect width="320" height="398" fill="url(#fp-weave)" />

      <g transform="translate(8 24) scale(0.74 0.88)">
        {/* sombra de la pieza */}
        <path d={outline} fill="#0B2A4A" opacity="0.4" filter="url(#fp-blur)" transform="translate(8 14)" />
        {/* hueso */}
        <path d={outline} fill="url(#fp-bone)" />
        <g clipPath="url(#fp-clip)">
          <rect x="20" y="20" width="290" height="190" fill="url(#fp-pink)" />
          <rect x="20" y="20" width="290" height="190" filter="url(#fp-bump)" opacity="0.5" style={{ mixBlendMode: "multiply" }} />
          <path d={outline} fill="none" stroke="#5C4A30" strokeWidth="26" opacity="0.32" filter="url(#fp-blur)" />
          {/* techo de la escotadura (cortical) */}
          <path d="M34 90 C60 54 130 38 204 38" fill="none" stroke="url(#fp-roof)" strokeWidth="26" strokeLinecap="round" />
          <path d="M34 90 C60 54 130 38 204 38" fill="none" stroke="#7A6446" strokeWidth="2.2" opacity="0.7" />
          {/* cresta residente (relieve suave) */}
          <path d="M178 44 C189 90 183 140 193 184" fill="none" stroke="#5C4A30" strokeWidth="11" strokeLinecap="round" opacity="0.28" filter="url(#fp-blur1)" transform="translate(4 1)" />
          <path d="M178 44 C189 90 183 140 193 184" fill="none" stroke="#FBF3E2" strokeWidth="5" strokeLinecap="round" opacity="0.6" filter="url(#fp-blur1)" transform="translate(-2 -1)" />
          {/* huella: remanente y haces */}
          <g clipPath="url(#fp-oval)">
            <ellipse cx="220" cy="114" rx="17" ry="46" transform="rotate(-8 220 114)" fill="#D9BC8C" opacity="0.8" />
            {Array.from({ length: 16 }).map((_, i) => (
              <path key={i} d={`M${203 + i * 2.2} 62 C${200 + i * 2.4} 90 ${206 + i * 2.1} 130 ${202 + i * 2.2} 168`} fill="none" stroke={i % 2 ? "#B38E55" : "#E6CFA3"} strokeWidth="1.3" opacity="0.7" />
            ))}
            <ellipse cx="220" cy="114" rx="17" ry="46" transform="rotate(-8 220 114)" fill="#1E7FD8" opacity="0.42" clipPath="url(#fp-am)" />
            <ellipse cx="220" cy="114" rx="17" ry="46" transform="rotate(-8 220 114)" fill="#00315C" opacity="0.5" clipPath="url(#fp-pl)" />
          </g>
          <ellipse cx="220" cy="114" rx="17" ry="46" transform="rotate(-8 220 114)" fill="none" stroke="#fff" strokeWidth="1.8" />
          {/* cresta bifurcada */}
          <path d="M200 112 C214 108 230 112 242 118" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
          {/* cartílago del borde posterior */}
          <path d={cart} fill="url(#fp-cart)" />
          <path d="M206 189 C232 176 248 156 250 124 C252 96 238 62 196 38" fill="none" stroke="#9BB4C4" strokeWidth="1.6" />
          <path d="M270 70 C282 90 284 120 276 150" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity="0.55" filter="url(#fp-blur1)" />
        </g>
        <path d={outline} fill="none" stroke="#7F6B4B" strokeWidth="1.6" />
        <text x="220" y="100" textAnchor="middle" fill="#fff" fontFamily="'Manrope','Inter',sans-serif" fontSize="15" fontWeight="800" stroke="#00315C" strokeWidth="2.6" paintOrder="stroke">AM</text>
        <text x="220" y="140" textAnchor="middle" fill="#fff" fontFamily="'Manrope','Inter',sans-serif" fontSize="15" fontWeight="800" stroke="#00315C" strokeWidth="2.6" paintOrder="stroke">PL</text>
      </g>

      {/* rótulos */}
      <path d={`M60 30 L${gp(90, 62)}`} {...lead} />
      <text x="14" y="16" {...lab}>Techo de la escotadura</text>
      <text x="14" y="28" {...lab} fontWeight={500}>(línea de Blumensaat)</text>
      <path d={`M214 24 L${gp(180, 52)}`} {...lead} />
      <text x="196" y="16" {...lab}>Cresta residente</text>
      <path d={`M232 118 L${gp(237, 116)}`} {...lead} />
      <text x="236" y="104" {...lab}>Huella</text>
      <text x="236" y="116" {...lab}>del LCA</text>
      <text x="236" y="128" {...lab} fontWeight={500}>AM + PL</text>
      <path d={`M232 178 L${gp(249, 150)}`} {...lead} />
      <text x="236" y="176" {...lab}>Interfaz</text>
      <text x="236" y="188" {...lab}>hueso–cartílago</text>
      <path d={`M70 184 L${gp(205, 113)}`} {...lead} />
      <text x="14" y="196" {...lab}>Cresta bifurcada</text>
      <g stroke="#5B3E9C" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <line x1="30" y1="219" x2="226" y2="219" />
        <path d="M38 214 L30 219 L38 224" /><path d="M218 214 L226 219 L218 224" />
      </g>
      <text x="44" y="216" fill="#5B3E9C" fontFamily="'Manrope','Inter',sans-serif" fontSize="10.5" fontWeight="800" stroke="#fff" strokeWidth="3" paintOrder="stroke">anterior</text>
      <text x="212" y="216" textAnchor="end" fill="#5B3E9C" fontFamily="'Manrope','Inter',sans-serif" fontSize="10.5" fontWeight="800" stroke="#fff" strokeWidth="3" paintOrder="stroke">posterior</text>
      <text x="236" y="232" fontFamily="'Inter',sans-serif" fontSize="8.5" fill="#0B2239" stroke="#fff" strokeWidth="2.5" paintOrder="stroke" textAnchor="start">rodilla derecha, 90°</text>

      {/* variantes de la línea de Blumensaat (clasificación de Iriuchishima) */}
      <text x="14" y="252" {...lab} fontSize={11.5}>Variantes de la línea de Blumensaat</text>
      {(() => {
        const A = [8, 54], B = [88, 16];
        const paneles = [
          { x: 12, nombre: "Recta", sub: "", d: `M${A[0]} ${A[1]} L${B[0]} ${B[1]}` },
          { x: 112, nombre: "Colina pequeña", sub: "menos de ½ de la línea", d: `M${A[0]} ${A[1]} L54 32 C60 22 64 11 72 11 C80 11 84 14 ${B[0]} ${B[1]}` },
          { x: 212, nombre: "Colina grande", sub: "más de ½ de la línea", d: `M${A[0]} ${A[1]} L26 45.4 C38 40 44 14 62 9 C74 6 82 12 ${B[0]} ${B[1]}` },
        ];
        return paneles.map((p) => (
          <g key={p.nombre} transform={`translate(${p.x} 262)`}>
            <rect width="96" height="62" rx="9" fill="#F4F8FC" stroke="#BCCDE0" strokeWidth="1" />
            <path d={`${p.d} L88 4 L8 4 Z`} fill="#E7D8BA" />
            <path d={`M${A[0]} ${A[1]} L${B[0]} ${B[1]}`} fill="none" stroke="#5B3E9C" strokeWidth="1.2" strokeDasharray="3 3" />
            <path d={p.d} fill="none" stroke="#7A6446" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <text x="48" y="76" textAnchor="middle" {...lab} fontSize={10}>{p.nombre}</text>
            {p.sub && <text x="48" y="87" textAnchor="middle" {...lab} fontSize={8.5} fontWeight={500}>{p.sub}</text>}
          </g>
        ));
      })()}
      <text x="14" y="368" {...lab} fontSize={9.5}>Con colina, el túnel quedó más superficial y más bajo.</text>
      <text x="14" y="380" {...lab} fontSize={9.5}>Confirmar la variante con Rx o TC antes de operar.</text>
      <text x="14" y="392" {...lab} fontSize={8} fontWeight={500}>Iriuchishima et al., KSSTA 2019. Línea punteada: base de la cuadrícula.</text>
    </svg>
  );
}

function PlateLCPFix({ haz = 1, fix = "boton-tornillo" }) {
  const f = "'Manrope','Inter',sans-serif";
  const AL = { out: "#8A6D2F", inn: C.tendon };
  const PM = { out: "#B3562F", inn: "#F6D9C6" };
  const T0 = [124, 160], T1 = [178, 129];
  const bands = haz === 2
    ? [{ k: "AL", c: AL, F0: [106, 56], F1: [142, 84] }, { k: "PM", c: PM, F0: [110, 78], F1: [152, 99] }]
    : [{ k: "AL", c: AL, F0: [106, 62], F1: [141, 90] }];
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const unit = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
  const ang = (a, b) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  const P = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  const allIn = fix === "doble-boton";
  const tw = haz === 2 ? 11 : 9;
  const gw = haz === 2 ? 5.6 : 7;

  const Button = ({ at, a, w = 17 }) => (
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${a + 90})`}>
      <rect x={-w / 2} y="-2.8" width={w} height="5.6" rx="2.8" fill={C.steel} stroke={C.steelDark} strokeWidth="1.2" />
      <circle cx={-w / 4} cy="0" r="1" fill={C.drape} />
      <circle cx={w / 4} cy="0" r="1" fill={C.drape} />
    </g>
  );
  const tUnit = unit(T0, T1);
  const tAng = ang(T0, T1);
  const T2 = lerp(T1, T0, 0.74);

  return (
    <PlateBase label={`Esquema sagital de rodilla: LCP ${haz === 2 ? "doble banda" : "monobanda"} con ${allIn ? "fijación all-inside con doble botón" : "botón en el fémur y tornillo en la tibia"}`}>
      {/* fémur y tibia */}
      <path d="M118 6 L170 6 L176 40 C198 52 200 94 172 106 C150 114 118 110 108 90 C98 68 108 50 122 42 Z" fill={C.bone} stroke={C.boneShade} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M104 124 L192 124 L184 152 L178 194 L128 194 L122 152 Z" fill={C.bone} stroke={C.boneShade} strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="106" y1="115" x2="190" y2="115" stroke={C.drape} strokeWidth="5" />

      {/* túneles / zócalos */}
      {bands.map((b) => {
        const S = allIn ? lerp(b.F1, b.F0, 0.6) : b.F0;
        return (
          <g key={b.k}>
            <line x1={b.F1[0]} y1={b.F1[1]} x2={S[0]} y2={S[1]} stroke={C.boneShade} strokeWidth={(haz === 2 ? 8 : 10) + 1.6} strokeLinecap="round" />
            {allIn && <line x1={S[0]} y1={S[1]} x2={b.F0[0]} y2={b.F0[1]} stroke={C.boneShade} strokeWidth="3.4" />}
            <line x1={b.F1[0]} y1={b.F1[1]} x2={S[0]} y2={S[1]} stroke="#FBF8F0" strokeWidth={haz === 2 ? 8 : 10} strokeLinecap="round" />
            {allIn && <line x1={S[0]} y1={S[1]} x2={b.F0[0]} y2={b.F0[1]} stroke="#FBF8F0" strokeWidth="1.8" />}
          </g>
        );
      })}
      <line x1={T1[0]} y1={T1[1]} x2={allIn ? T2[0] : T0[0]} y2={allIn ? T2[1] : T0[1]} stroke={C.boneShade} strokeWidth={tw + 3} strokeLinecap="round" />
      {allIn && <line x1={T2[0]} y1={T2[1]} x2={T0[0]} y2={T0[1]} stroke={C.boneShade} strokeWidth="3.4" />}
      <line x1={T1[0]} y1={T1[1]} x2={allIn ? T2[0] : T0[0]} y2={allIn ? T2[1] : T0[1]} stroke="#FBF8F0" strokeWidth={tw + 1.4} strokeLinecap="round" />
      {allIn && <line x1={T2[0]} y1={T2[1]} x2={T0[0]} y2={T0[1]} stroke="#FBF8F0" strokeWidth="1.8" />}

      {/* injertos: tramo intraarticular y dentro del hueso */}
      {bands.map((b, i) => {
        const S = allIn ? lerp(b.F1, b.F0, 0.6) : lerp(b.F1, b.F0, 0.8);
        const off = haz === 2 ? (i === 0 ? -2.4 : 2.4) : 0;
        const tStart = [T1[0] + off * 0.4, T1[1] + off];
        const tEnd = allIn ? lerp(T1, T0, 0.72) : T0;
        const tEndO = [tEnd[0] + off * 0.4, tEnd[1] + off];
        const path = `M${P(tStart)} C${(tStart[0] + 2).toFixed(1)} ${(tStart[1] - 16 - i * 4).toFixed(1)} ${(b.F1[0] + 20).toFixed(1)} ${(b.F1[1] + 16).toFixed(1)} ${P(b.F1)}`;
        return (
          <g key={b.k} fill="none" strokeLinecap="round">
            <path d={path} stroke={b.c.out} strokeWidth={gw} />
            <path d={path} stroke={b.c.inn} strokeWidth={gw - 2.6} />
            <line x1={b.F1[0]} y1={b.F1[1]} x2={S[0]} y2={S[1]} stroke={b.c.out} strokeWidth={gw} />
            <line x1={b.F1[0]} y1={b.F1[1]} x2={S[0]} y2={S[1]} stroke={b.c.inn} strokeWidth={gw - 2.6} />
            <line x1={tStart[0]} y1={tStart[1]} x2={tEndO[0]} y2={tEndO[1]} stroke={b.c.out} strokeWidth={gw} />
            <line x1={tStart[0]} y1={tStart[1]} x2={tEndO[0]} y2={tEndO[1]} stroke={b.c.inn} strokeWidth={gw - 2.6} />
          </g>
        );
      })}

      {/* lado femoral: lazo y botón */}
      {bands.map((b, i) => {
        const S = allIn ? lerp(b.F1, b.F0, 0.6) : lerp(b.F1, b.F0, 0.8);
        const u = unit(b.F1, b.F0);
        const btn = [b.F0[0] + u[0] * 3.5, b.F0[1] + u[1] * 3.5];
        return (
          <g key={b.k}>
            <line x1={S[0]} y1={S[1]} x2={btn[0]} y2={btn[1]} stroke={C.suture} strokeWidth="1.8" strokeLinecap="round" />
            <Button at={btn} a={ang(b.F1, b.F0)} />
          </g>
        );
      })}

      {/* lado tibial */}
      {!allIn && (() => {
        const n = [-tUnit[1], tUnit[0]];
        const offs = haz === 2 ? [-3.2, 3.2] : [0];
        return offs.map((o, i) => {
          const c = lerp(T0, T1, 0.2);
          const cx = c[0] + n[0] * o, cy = c[1] + n[1] * o;
          const w = haz === 2 ? 5 : 8;
          return (
            <g key={i} transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${tAng})`}>
              <rect x="-13" y={-w / 2} width="26" height={w} rx="2" fill={C.steel} stroke={C.steelDark} strokeWidth="1.2" />
              {[-9, -4.5, 0, 4.5, 9].map((x) => <line key={x} x1={x} y1={-w / 2} x2={x + 2} y2={w / 2} stroke={C.steelDark} strokeWidth="1" />)}
            </g>
          );
        });
      })()}
      {allIn && (() => {
        const u = unit(T1, T0);
        const btn = [T0[0] + u[0] * 3.5, T0[1] + u[1] * 3.5];
        const ends = haz === 2 ? [-2.4, 2.4] : [0];
        const T2b = lerp(T1, T0, 0.72);
        return (
          <g>
            {ends.map((o, i) => (
              <line key={i} x1={T2b[0] + o * 0.4} y1={T2b[1] + o} x2={btn[0]} y2={btn[1] + o * 0.5} stroke={C.suture} strokeWidth="1.8" strokeLinecap="round" />
            ))}
            <Button at={btn} a={ang(T1, T0)} w={haz === 2 ? 24 : 17} />
          </g>
        );
      })()}

      {/* rótulos */}
      <g fontFamily={f} fontSize="11" fontWeight="700">
        <text x="8" y="22" fill={C.inkSoft}>{haz === 2 ? "botones" : "botón"}</text>
        <text x="8" y="35" fill={C.inkSoft}>{haz === 2 ? "femorales" : "femoral"}</text>
        <line x1="68" y1="32" x2="101" y2="52" stroke={C.inkSoft} strokeWidth="0.9" />
        {!allIn && <text x="100" y="190" textAnchor="end" fill={C.inkSoft}>{haz === 2 ? "tornillos tibiales" : "tornillo tibial"}</text>}
        {!allIn && <line x1="103" y1="186" x2="130" y2="154" stroke={C.inkSoft} strokeWidth="0.9" />}
        {allIn && <text x="100" y="190" textAnchor="end" fill={C.inkSoft}>botón tibial</text>}
        {allIn && <line x1="103" y1="186" x2="120" y2="164" stroke={C.inkSoft} strokeWidth="0.9" />}
        <text x="204" y="74" fill={AL.out}>{haz === 2 ? "banda AL" : "injerto de LCP"}</text>
        {haz === 2 && <text x="204" y="98" fill={PM.out}>banda PM</text>}
        {allIn && <text x="206" y="154" fill={C.inkSoft} fontSize="10" fontWeight="600">zócalos ciegos</text>}
      </g>
      <text x="232" y="190" fontSize="10" fill={C.inkSoft} fontFamily="'Schibsted Grotesk',sans-serif">vista sagital</text>
    </PlateBase>
  );
}

function PlateLCPSB() { return <PlateLCPFix haz={1} fix="boton-tornillo" />; }
function PlateLCPDB() { return <PlateLCPFix haz={2} fix="doble-boton" />; }

function Variantes({ g }) {
  const [k, setK] = useState(0);
  const v = g.variantes[k];
  return (
    <div className="gi-var">
      <h4 className="gi-var-title">Variantes de fijación</h4>
      <div className="gi-tabs" role="group" aria-label="Sistema de fijación">
        {g.variantes.map((x, i) => (
          <button key={x.fix} className="gi-tab" aria-pressed={k === i} onClick={() => setK(i)}>{x.nombre}</button>
        ))}
      </div>
      <PlateLCPFix haz={g.haz} fix={v.fix} />
      <p className="gi-card-text" style={{ color: C.ink }}>{v.intro}</p>
      <ol className="gi-steps">
        {v.pasos.map((p, i) => <li key={i}><span>{p}</span></li>)}
      </ol>
      <div className="gi-impl-cols">
        <div className="gi-pro"><span className="gi-mini">Ventajas</span>{v.pro}</div>
        <div className="gi-con"><span className="gi-mini">Consideraciones</span>{v.con}</div>
      </div>
      <div className="gi-tip"><b>Para la mesa: </b>{v.mesa}</div>
    </div>
  );
}

const CMP_LCP = [
  ["Bandas reconstruidas", "Solo la anterolateral (AL)", "AL y posteromedial (PM)"],
  ["Injertos", "Uno, de 8–9 mm", "Dos: AL ≥ 9 mm y PM ≥ 7 mm"],
  ["Túneles", "1 femoral y 1 tibial", "2 femorales y 1 tibial (en all-inside, 2 zócalos femorales y 1 tibial)"],
  ["Tensado", "A 90° de flexión, con cajón anterior", "AL a 90° y PM a 0° (30° en otras técnicas)"],
  ["En cadáver: traslación posterior", "Mejora, pero queda por encima de la rodilla intacta", "Sin diferencia con la rodilla intacta"],
  ["Resultados clínicos", "Es la más usada. Varias revisiones no hallan diferencia funcional a medio y largo plazo", "Algunas series muestran mejor IKDC. La evidencia es discutida"],
  ["Complejidad", "Menos tiempo y menos material", "Más tiempo, más implantes y más puntos de falla"],
];

function ComparativaLCP() {
  return (
    <section className="gi-panel gi-cmp" aria-label="Comparación entre LCP monobanda y doble banda">
      <h2 className="gi-card-title" style={{ fontSize: "1.2rem" }}>Monobanda y doble banda, de un vistazo</h2>
      <div className="gi-cmp-row gi-cmp-head"><span></span><span>Monobanda</span><span>Doble banda</span></div>
      {CMP_LCP.map((r) => (
        <div key={r[0]} className="gi-cmp-row"><b>{r[0]}</b><span>{r[1]}</span><span>{r[2]}</span></div>
      ))}
      <p className="gi-note" style={{ marginTop: 14 }}>Datos de cadáver: Orthop J Sports Med 2026 (injertos porcinos, rodillas embalsamadas). Técnica anatómica de doble banda: J Bone Joint Surg Essent Surg Tech 2017 y 2012. Ángulos de fijación: Arthrosc Tech 2016. Un estudio biomecánico en cadáver recomienda fijar la AL a 90°.</p>
      <a href="#capitulo-plt" className="gi-link">Capítulo extra: tenodesis posterolateral <ArrowRight size={14} /></a>
    </section>
  );
}

const PLATES = {
  btb: PlateBTB,
  hamstring: PlateHamstring,
  quad: PlateQuad,
  allo: PlateAllo,
  tape: PlateTape,
  remnant: PlateRemnant,
  rectus: PlateRectus,
  lateral: PlateKneeLateral,
  lemaire: PlateKneeLemaire,
  medial: PlateKneeMedial,
  tenodesis: PlateTenodesisLCP,
  lcpsb: PlateLCPSB,
  lcpdb: PlateLCPDB,
};

const PLATE_FOR = {
  hth: "btb",
  "sherman-rp": "remnant",
  isq: "hamstring",
  cuad: "quad",
  alo: "allo",
  "lci-aum": "medial",
  "lce-recon": "lateral",
  "recto-ant-lcp": "rectus",
  "aug-cinta": "tape",
  "larson-mod": "lateral",
  "lemaire-mod": "lemaire",
  "lcp-no-anat": "tenodesis",
  "lcp-sb": "lcpsb",
  "lcp-db": "lcpdb",
};

function GraftPlate({ id }) {
  const Comp = PLATES[PLATE_FOR[id]] || PlateHamstring;
  return <Comp />;
}

/* ───────── Íconos de implantes ───────── */

function ImplantBody({ nombre }) {
  const n = nombre.toLowerCase();
  let body;
  if (n.includes("híbrido")) {
    body = (
      <>
        <rect x="22" y="28" width="46" height="12" rx="6" fill={C.steel} stroke={C.steelDark} strokeWidth="1.6" />
        <circle cx="32" cy="34" r="2.2" fill={C.paper} />
        <circle cx="58" cy="34" r="2.2" fill={C.paper} />
        <g transform="rotate(40 70 76)">
          <rect x="56" y="48" width="28" height="56" rx="6" fill={C.steel} stroke={C.steelDark} strokeWidth="1.6" />
          {[58, 66, 74, 82, 90, 98].map((y) => <line key={y} x1="56" x2="84" y1={y} y2={y - 4} stroke={C.steelDark} strokeWidth="1.2" />)}
        </g>
      </>
    );
  } else if (n.includes("botón")) {
    body = (
      <>
        <rect x="20" y="46" width="62" height="16" rx="8" fill={C.steel} stroke={C.steelDark} strokeWidth="1.6" />
        <circle cx="38" cy="54" r="3" fill={C.paper} />
        <circle cx="64" cy="54" r="3" fill={C.paper} />
        <path d="M38 54 C30 80 40 98 56 104 M64 54 C72 80 66 98 56 104" fill="none" stroke={C.suture} strokeWidth="2.4" strokeLinecap="round" />
      </>
    );
  } else if (n.includes("ancla")) {
    body = (
      <>
        <rect x="42" y="50" width="18" height="52" rx="5" fill={C.steel} stroke={C.steelDark} strokeWidth="1.6" />
        {[60, 70, 80, 90].map((y) => <line key={y} x1="42" x2="60" y1={y} y2={y - 5} stroke={C.steelDark} strokeWidth="1.2" />)}
        <ellipse cx="51" cy="44" rx="13" ry="9" fill="none" stroke={C.steelDark} strokeWidth="2.4" />
        <path d="M38 40 C20 26 18 14 30 12 M64 40 C82 26 86 14 74 12" fill="none" stroke={C.suture} strokeWidth="6" strokeLinecap="round" />
      </>
    );
  } else if (n.includes("grapa")) {
    body = (
      <>
        <path d="M30 40 L30 94 L40 104 L50 94 L50 56 L70 56 L70 94 L80 104 L90 94 L90 40 Z" fill="none" />
        <path d="M32 44 L88 44 L88 92 M32 44 L32 92" fill="none" stroke={C.steelDark} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M32 44 L88 44 L88 92 M32 44 L32 92" fill="none" stroke={C.steel} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M32 92 l-3 12 M88 92 l3 12" stroke={C.steelDark} strokeWidth="3" strokeLinecap="round" />
      </>
    );
  } else {
    const bio = n.includes("bioabsorbible");
    body = (
      <g transform="rotate(38 60 60)">
        <rect x="44" y="22" width="32" height="76" rx="8" fill={bio ? C.tendonLight : C.steel} stroke={bio ? C.tendonShade : C.steelDark} strokeWidth="1.8" strokeDasharray={bio ? "4 3" : "0"} />
        {[34, 44, 54, 64, 74, 84].map((y) => <line key={y} x1="44" x2="76" y1={y} y2={y - 5} stroke={bio ? C.tendonShade : C.steelDark} strokeWidth="1.4" />)}
        <polygon points="60,27 66,31 66,38 60,42 54,38 54,31" fill={C.drape} stroke={bio ? C.tendonShade : C.steelDark} strokeWidth="1.2" />
      </g>
    );
  }
  return body;
}

function ImplantDefs() {
  return (
    <defs>
      <linearGradient id="gi-metalH" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#56646a" /><stop offset=".18" stopColor="#aebcc0" /><stop offset=".38" stopColor="#f2f6f6" />
        <stop offset=".6" stopColor="#9fb0b4" /><stop offset=".85" stopColor="#5b6a70" /><stop offset="1" stopColor="#3f4b50" />
      </linearGradient>
      <linearGradient id="gi-metalV" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#f6fafa" /><stop offset=".5" stopColor="#c3d0d3" /><stop offset="1" stopColor="#8a9ca1" />
      </linearGradient>
      <linearGradient id="gi-bioH" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#a9894a" /><stop offset=".2" stopColor="#dcc38a" /><stop offset=".4" stopColor="#f6ead0" />
        <stop offset=".65" stopColor="#d2b77c" /><stop offset="1" stopColor="#98793f" />
      </linearGradient>
      <radialGradient id="gi-tile" cx=".5" cy=".38" r=".85">
        <stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#D8E4F1" />
      </radialGradient>
      <filter id="gi-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4" /></filter>
      <clipPath id="gi-clip-body"><path d="M45 24 L75 24 L75 92 Q75 101 60 109 Q45 101 45 92 Z" /></clipPath>
    </defs>
  );
}

function ScrewArt({ bio }) {
  const ys = [28, 36, 44, 52, 60, 68, 76, 84, 92, 100];
  return (
    <g transform="rotate(30 60 62)">
      <path d="M45 24 L75 24 L75 92 Q75 101 60 109 Q45 101 45 92 Z" fill={bio ? "url(#gi-bioH)" : "url(#gi-metalH)"} />
      <g clipPath="url(#gi-clip-body)">
        {ys.map((y) => (
          <g key={y}>
            <path d={`M44 ${y + 5} L76 ${y - 2} L76 ${y + 1.5} L44 ${y + 8.5} Z`} fill={bio ? "rgba(110,80,30,.5)" : "rgba(25,40,46,.55)"} />
            <path d={`M44 ${y + 3.6} L76 ${y - 3.4}`} stroke="#fff" strokeOpacity=".55" strokeWidth=".9" />
          </g>
        ))}
      </g>
      <ellipse cx="60" cy="24" rx="15.5" ry="5.4" fill={bio ? "#ecd9a8" : "#dfe7e8"} stroke={bio ? "#8d6f35" : "#6f8187"} strokeWidth="1" />
      <ellipse cx="60" cy="24" rx="7.4" ry="2.7" fill={bio ? "#6e5324" : "#26343a"} />
      <ellipse cx="57" cy="22.6" rx="9" ry="1.2" fill="#fff" opacity=".45" />
    </g>
  );
}

function ButtonArt() {
  return (
    <g transform="rotate(-10 60 40)">
      <rect x="16" y="33" width="88" height="20" rx="10" fill="#6f8187" />
      <rect x="16" y="29" width="88" height="20" rx="10" fill="url(#gi-metalV)" stroke="#6b7d82" strokeWidth=".8" />
      <ellipse cx="44" cy="39" rx="6.4" ry="4.6" fill="#26343a" stroke="#eef4f4" strokeWidth="1.2" />
      <ellipse cx="76" cy="39" rx="6.4" ry="4.6" fill="#26343a" stroke="#eef4f4" strokeWidth="1.2" />
      <path d="M44 40 C38 70 48 94 60 104 C72 94 82 70 76 40" fill="none" stroke="#1f4f8c" strokeWidth="4.4" strokeLinecap="round" />
      <path d="M44 40 C38 70 48 94 60 104 C72 94 82 70 76 40" fill="none" stroke="#2F6DB5" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M43 42 C38 70 47 92 59 102" fill="none" stroke="#9cc4f2" strokeWidth="1" strokeLinecap="round" opacity=".8" />
      <path d="M76 40 C70 62 64 82 60 104" fill="none" stroke="#f7f6f0" strokeWidth="2" strokeLinecap="round" />
      <path d="M76 40 C70 62 64 82 60 104" fill="none" stroke="#2F6DB5" strokeWidth="1.1" strokeDasharray="2.4 3" />
      <ellipse cx="32" cy="35" rx="9" ry="1.4" fill="#fff" opacity=".6" />
    </g>
  );
}

function AnchorArt() {
  return (
    <g>
      <path d="M60 54 C60 36 34 36 34 14" fill="none" stroke="#b9c4c7" strokeWidth="12" strokeLinecap="round" />
      <path d="M60 54 C60 36 34 36 34 14" fill="none" stroke="#f7f6f1" strokeWidth="10" strokeLinecap="round" />
      <path d="M60 54 C60 36 34 36 34 14" fill="none" stroke="#2F6DB5" strokeWidth="1.2" strokeDasharray="2.4 2.4" />
      <path d="M60 54 C60 36 86 36 86 14" fill="none" stroke="#b9c4c7" strokeWidth="12" strokeLinecap="round" />
      <path d="M60 54 C60 36 86 36 86 14" fill="none" stroke="#f7f6f1" strokeWidth="10" strokeLinecap="round" />
      <path d="M60 54 C60 36 86 36 86 14" fill="none" stroke="#2F6DB5" strokeWidth="1.2" strokeDasharray="2.4 2.4" />
      <clipPath id="gi-clip-anchor"><path d="M47 58 L73 58 L73 100 Q73 108 60 114 Q47 108 47 100 Z" /></clipPath>
      <path d="M47 58 L73 58 L73 100 Q73 108 60 114 Q47 108 47 100 Z" fill="url(#gi-metalH)" />
      <g clipPath="url(#gi-clip-anchor)">
        {[64, 71, 78, 85, 92, 99, 106].map((y) => (
          <g key={y}>
            <path d={`M46 ${y + 3} L74 ${y - 2} L74 ${y + 1} L46 ${y + 6} Z`} fill="rgba(25,40,46,.55)" />
            <path d={`M46 ${y + 2} L74 ${y - 3}`} stroke="#fff" strokeOpacity=".5" strokeWidth=".8" />
          </g>
        ))}
      </g>
      <rect x="44" y="52" width="32" height="9" rx="4" fill="url(#gi-metalV)" stroke="#6b7d82" strokeWidth=".8" />
      <ellipse cx="60" cy="56" rx="7" ry="2.2" fill="#26343a" />
    </g>
  );
}

function StapleArt() {
  const barbs = [62, 74, 86];
  return (
    <g>
      <rect x="26" y="30" width="68" height="11" rx="5.5" fill="url(#gi-metalV)" stroke="#6b7d82" strokeWidth=".8" />
      <rect x="26" y="36" width="11" height="58" rx="2" fill="url(#gi-metalH)" />
      <rect x="83" y="36" width="11" height="58" rx="2" fill="url(#gi-metalH)" />
      <polygon points="26,94 37,94 31.5,110" fill="url(#gi-metalH)" />
      <polygon points="83,94 94,94 88.5,110" fill="url(#gi-metalH)" />
      {barbs.map((y) => (
        <g key={y}>
          <polygon points={`26,${y} 19,${y + 7} 26,${y + 9}`} fill="#7f9196" />
          <polygon points={`94,${y} 101,${y + 7} 94,${y + 9}`} fill="#7f9196" />
        </g>
      ))}
      <rect x="30" y="31.4" width="60" height="2" rx="1" fill="#fff" opacity=".7" />
    </g>
  );
}

function DoubleButtonArt() {
  return (
    <g>
      <rect x="38" y="40" width="44" height="42" rx="9" fill={C.tendon} stroke={C.tendonShade} strokeWidth="1.4" />
      {[48, 56, 64, 72].map((y) => <line key={y} x1="40" x2="80" y1={y} y2={y} stroke={C.tendonShade} strokeWidth=".9" opacity=".7" />)}
      <path d="M46 24 L46 44 M74 24 L74 44 M46 80 L46 100 M74 80 L74 100" fill="none" stroke="#2F6DB5" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="26" y="10" width="68" height="15" rx="7.5" fill="url(#gi-metalV)" stroke="#6b7d82" strokeWidth=".8" />
      <ellipse cx="46" cy="17.5" rx="5" ry="3.6" fill="#26343a" stroke="#eef4f4" strokeWidth="1" />
      <ellipse cx="74" cy="17.5" rx="5" ry="3.6" fill="#26343a" stroke="#eef4f4" strokeWidth="1" />
      <rect x="26" y="98" width="68" height="15" rx="7.5" fill="url(#gi-metalV)" stroke="#6b7d82" strokeWidth=".8" />
      <ellipse cx="46" cy="105.5" rx="5" ry="3.6" fill="#26343a" stroke="#eef4f4" strokeWidth="1" />
      <ellipse cx="74" cy="105.5" rx="5" ry="3.6" fill="#26343a" stroke="#eef4f4" strokeWidth="1" />
    </g>
  );
}

function ImplantIcon({ nombre }) {
  const n = nombre.toLowerCase();
  let art;
  if (n.includes("doble botón")) art = <DoubleButtonArt />;
  else if (n.includes("híbrido")) {
    art = (
      <>
        <g transform="translate(-4 -6) scale(.74)"><ButtonArt /></g>
        <g transform="translate(34 24) scale(.7)"><ScrewArt /></g>
      </>
    );
  } else if (n.includes("botón")) art = <ButtonArt />;
  else if (n.includes("ancla")) art = <AnchorArt />;
  else if (n.includes("grapa")) art = <StapleArt />;
  else art = <ScrewArt bio={n.includes("bioabsorbible")} />;
  return (
    <svg viewBox="0 0 120 120" className="gi-implant" role="img" aria-label={nombre}>
      <ImplantDefs />
      <rect width="120" height="120" rx="14" fill="url(#gi-tile)" />
      <ellipse cx="62" cy="111" rx="30" ry="4.5" fill="#0B2239" opacity=".2" filter="url(#gi-soft)" />
      {art}
    </svg>
  );
}

/* ───────── Calibrador de la portada (animado) ───────── */

function HeroPlate() {
  const holes = [
    { d: 7, x: 100 }, { d: 8, x: 190 }, { d: 9, x: 280 }, { d: 10, x: 370 }, { d: 11, x: 460 },
  ];
  const s = 6;
  const HY = 140; // centro de los orificios
  return (
    <svg viewBox="0 0 560 430" className="gi-hero-plate" role="img" aria-label="Calibrador de injertos de acero: un injerto de isquiotibiales de 9 milímetros entra por el orificio de 9 y uno de hueso-tendón-hueso de 10 milímetros entra por el orificio de 10, ambos con sutura Krackow">
      <defs>
        <linearGradient id="hp-drape" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9F0F8" /><stop offset="0.55" stopColor="#DCE7F3" /><stop offset="1" stopColor="#CBDAEB" />
        </linearGradient>
        <pattern id="hp-weave" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 0.5H5M0.5 0V5" stroke="#8FA9C6" strokeWidth="0.5" opacity="0.22" />
        </pattern>
        <linearGradient id="hp-steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EEF2F5" /><stop offset="0.12" stopColor="#CBD4DC" /><stop offset="0.55" stopColor="#B3BEC9" /><stop offset="1" stopColor="#97A5B3" />
        </linearGradient>
        <linearGradient id="hp-steelH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" /><stop offset="0.3" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.7" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.14" />
        </linearGradient>
        <linearGradient id="hp-lip" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8795A4" /><stop offset="1" stopColor="#5E6D7D" />
        </linearGradient>
        <linearGradient id="hp-chamfer" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7C8A98" /><stop offset="0.5" stopColor="#C9D2DB" /><stop offset="1" stopColor="#F4F7F9" />
        </linearGradient>
        <radialGradient id="hp-bore" cx="0.42" cy="0.38" r="0.75">
          <stop offset="0" stopColor="#0B1622" /><stop offset="1" stopColor="#223548" />
        </radialGradient>
        <linearGradient id="hp-boreRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.7" /><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity="0.6" />
        </linearGradient>
        <radialGradient id="hp-face" cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#FBF3E6" /><stop offset="0.7" stopColor="#EEDFCB" /><stop offset="1" stopColor="#CDB894" />
        </radialGradient>
        <linearGradient id="hp-ruler" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4F7FA" /><stop offset="1" stopColor="#C9D3DD" />
        </linearGradient>
        <filter id="hp-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7" /></filter>
        <filter id="hp-blur2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
        <filter id="hp-brush" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.004 0.9" numOctaves="2" seed="4" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.6 0 0 0 -0.62" />
        </filter>
        <radialGradient id="hp-shade" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#060E18" stopOpacity="0.95" /><stop offset="0.6" stopColor="#060E18" stopOpacity="0.55" /><stop offset="1" stopColor="#060E18" stopOpacity="0.12" />
        </radialGradient>
        <linearGradient id="hp-cylT" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8F6C22" /><stop offset="0.14" stopColor="#C6A152" /><stop offset="0.5" stopColor="#E3C783" /><stop offset="0.7" stopColor="#F3E3B3" /><stop offset="0.86" stopColor="#D9BC72" /><stop offset="1" stopColor="#A98234" />
        </linearGradient>
        <linearGradient id="hp-cylB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8F807A" /><stop offset="0.14" stopColor="#CFC2B8" /><stop offset="0.5" stopColor="#EBE1D8" /><stop offset="0.7" stopColor="#FAF6F1" /><stop offset="0.86" stopColor="#DDD2C8" /><stop offset="1" stopColor="#A59890" />
        </linearGradient>
        <clipPath id="hp-out9"><path clipRule="evenodd" d="M0 0H560V430H0Z M253 140a27 27 0 1 0 54 0a27 27 0 1 0 -54 0Z" /></clipPath>
        <clipPath id="hp-in9"><circle cx="280" cy="140" r="27" /></clipPath>
        <clipPath id="hp-out10"><path clipRule="evenodd" d="M0 0H560V430H0Z M340 140a30 30 0 1 0 60 0a30 30 0 1 0 -60 0Z" /></clipPath>
        <clipPath id="hp-in10"><circle cx="370" cy="140" r="30" /></clipPath>
        <clipPath id="hp-bg"><rect width="560" height="430" rx="22" /></clipPath>
        <clipPath id="hp-clip"><rect x="36" y="56" width="488" height="176" rx="14" /></clipPath>
      </defs>

      {/* campo quirúrgico */}
      <rect width="560" height="430" rx="22" fill="url(#hp-drape)" />
      <rect width="560" height="430" rx="22" fill="url(#hp-weave)" />
      <path d="M0 300 C140 270 300 330 560 280 L560 430 L0 430Z" fill="#fff" opacity="0.18" clipPath="url(#hp-bg)" />

      {/* sombra del calibrador */}
      <rect x="44" y="76" width="488" height="190" rx="16" fill="#0B2A4A" opacity="0.32" filter="url(#hp-blur)" />

      {/* calibrador de acero */}
      <rect x="36" y="56" width="488" height="196" rx="14" fill="url(#hp-lip)" />
      <rect x="36" y="56" width="488" height="176" rx="14" fill="url(#hp-steel)" />
      <rect x="36" y="56" width="488" height="176" rx="14" fill="url(#hp-steelH)" />
      <g clipPath="url(#hp-clip)"><rect x="36" y="56" width="488" height="176" filter="url(#hp-brush)" opacity="0.55" /></g>
      <rect x="37" y="57" width="486" height="174" rx="13" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="1.4" />
      <path d="M50 232 H510" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.2" />
      <text x="54" y="84" fontSize="12" fontWeight="700" fill="#5A6877" fontFamily="'Manrope','Inter',sans-serif" letterSpacing="1">mm</text>

      {/* orificios */}
      {holes.map((h) => {
        const r = (h.d * s) / 2;
        return (
          <g key={h.d}>
            <text x={h.x} y={HY - r - 13} textAnchor="middle" fontSize="23" fontWeight="800" fill="#fff" opacity="0.85" fontFamily="'Manrope','Inter',sans-serif" transform="translate(0 1.2)">{h.d}</text>
            <text x={h.x} y={HY - r - 13} textAnchor="middle" fontSize="23" fontWeight="800" fill="#4B5A69" fontFamily="'Manrope','Inter',sans-serif">{h.d}</text>
            <circle cx={h.x} cy={HY} r={r + 4.5} fill="url(#hp-chamfer)" />
            <circle cx={h.x} cy={HY} r={r + 0.5} fill="#2B3A49" />
            {h.d !== 9 && (
              <>
                <circle cx={h.x} cy={HY} r={r} fill="url(#hp-bore)" />
                <circle cx={h.x} cy={HY} r={r - 1.5} fill="none" stroke="url(#hp-boreRim)" strokeWidth="3" />
              </>
            )}
          </g>
        );
      })}

      {/* injertos entrando en los orificios (animados) */}
      {[
        { key: "a", kind: "ist", tip: [280, 140], th: 123.4, dx: -33, dy: 50, hole: 9 },
        { key: "b", kind: "hth", tip: [370, 140], th: 56.6, dx: 33, dy: 50, hole: 10 },
      ].map((g) => (
        <g key={g.key}>
          <g clipPath={`url(#hp-out${g.hole})`}>
            <g className={`gi-slide gi-slide-${g.key}`} style={{ "--dx": g.dx + "px", "--dy": g.dy + "px" }}>
              <GraftArt {...g} shadow />
            </g>
          </g>
          <g clipPath={`url(#hp-in${g.hole})`}>
            <g className={`gi-slide gi-slide-${g.key}`} style={{ "--dx": g.dx + "px", "--dy": g.dy + "px" }}>
              <GraftArt {...g} />
            </g>
          </g>
          <circle cx={g.tip[0]} cy={g.tip[1]} r={(g.hole * s) / 2} fill="url(#hp-shade)" />
          <circle cx={g.tip[0]} cy={g.tip[1]} r={(g.hole * s) / 2 - 1} fill="none" stroke="url(#hp-boreRim)" strokeWidth="3" />
        </g>
      ))}

      {/* rótulos con marcador */}
      <g fill="#5B3E9C" fontFamily="'Manrope','Inter',sans-serif">
        <text x="40" y="34" fontSize="26" fontWeight="800">Ø 9 mm</text>
        <text x="40" y="50" fontSize="12.5" fontWeight="600">isquiotibiales (semitendinoso)</text>
        <path d="M40 54 C 80 58 130 51 188 55" fill="none" stroke="#5B3E9C" strokeWidth="1.6" strokeLinecap="round" />
        <text x="520" y="34" fontSize="26" fontWeight="800" textAnchor="end">Ø 10 mm</text>
        <text x="520" y="50" fontSize="12.5" fontWeight="600" textAnchor="end">hueso-tendón-hueso (HTH)</text>
        <path d="M520 54 C 480 58 430 51 372 55" fill="none" stroke="#5B3E9C" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* regla metálica */}
      <rect x="40" y="388" width="480" height="30" rx="5" fill="#0B2A4A" opacity="0.25" filter="url(#hp-blur2)" transform="translate(0 4)" />
      <rect x="40" y="388" width="480" height="30" rx="5" fill="url(#hp-ruler)" stroke="#9FB0C2" strokeWidth="1" />
      {Array.from({ length: 97 }).map((_, i) => {
        const x = 52 + i * 4.8;
        const big = i % 10 === 0;
        const mid = i % 5 === 0;
        return <line key={i} x1={x} x2={x} y1={388} y2={388 + (big ? 14 : mid ? 10 : 6)} stroke="#1B2B3C" strokeWidth={big ? 1.3 : 0.9} />;
      })}
      {Array.from({ length: 10 }).map((_, i) => (
        <text key={i} x={52 + i * 48} y={412} textAnchor="middle" fontSize="10" fontWeight="600" fill="#1B2B3C" fontFamily="'Manrope','Inter',sans-serif">{i * 10}</text>
      ))}
    </svg>
  );
}

/* Injerto dibujado en coordenadas locales: la punta en (0,0) y el extremo libre hacia +x */
function GraftArt({ kind, tip, th, shadow }) {
  const f = (n) => n.toFixed(1);
  const hth = kind === "hth";
  const L = hth ? 165 : 165;
  const R = hth ? 28 : 26;
  const Rt = hth ? 20 : 26;
  const sut = (d, w = 3) => (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#0F2B52" strokeOpacity="0.38" strokeWidth={w + 1.6} transform="translate(1 2)" />
      <path d={d} stroke="#2F6DB5" strokeWidth={w} />
      <path d={d} stroke="#8DB6E6" strokeWidth="1" transform="translate(-0.5 -0.7)" />
    </g>
  );
  // Krackow: zigzag entre dos rieles con lazadas de bloqueo en los bordes
  const kr = (x0, x1, E, K) => {
    const dd = (x1 - x0) / K;
    const pts = [];
    for (let j = 0; j < K; j++) {
      const sg = j % 2 ? -1 : 1;
      pts.push([x0 + j * dd, sg * E], [x0 + j * dd + dd * 0.72, -sg * E]);
    }
    const path = pts.map((p, i) => `${i ? "L" : "M"}${f(p[0])} ${f(p[1])}`).join(" ");
    return (
      <g>
        {sut(path, 3.2)}
        {pts.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1] + Math.sign(p[1]) * 4.2} r="3.6" fill="none" stroke="#2F6DB5" strokeWidth="2.1" />
        ))}
      </g>
    );
  };
  const cylFibers = (x0, x1, ys, c1, c2) =>
    ys.map((y, i) => (
      <line key={y} x1={x0 + (i % 3) * 5} x2={x1 - 4} y1={y} y2={y} stroke={i % 2 ? c1 : c2} strokeWidth={i % 3 ? 0.9 : 1.3} opacity={0.35 + (i % 4) * 0.08} strokeDasharray={`${26 + i * 6} ${5 + (i % 3) * 3} ${12 + i * 2} ${7 + (i % 2) * 4}`} />
    ));
  const face = (x, ry, dots) => (
    <g>
      <ellipse cx={x} cy="0" rx="6" ry={ry} fill="url(#hp-face)" stroke={hth ? "#8F7F78" : "#A5832F"} strokeWidth="1.3" />
      {Array.from({ length: dots }).map((_, i) => (
        <circle key={i} cx={x + ((i * 3) % 5) - 2} cy={(((i * 37) % 100) / 100 - 0.5) * ry * 1.5} r="1.1" fill={hth ? "#D9B9A0" : "#C8A45A"} opacity="0.8" />
      ))}
    </g>
  );
  return (
    <g>
      {shadow && (
        <g transform="translate(9 12)">
          <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${th})`}>
            <rect x="0" y={-R} width={L} height={R * 2} rx="6" fill="#0B2A4A" opacity="0.38" filter="url(#hp-blur)" />
          </g>
        </g>
      )}
      <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${th})`}>
        {!hth && (
          <g>
            <rect x="0" y={-R} width={L} height={R * 2} rx="11" fill="url(#hp-cylT)" stroke="#8F6C22" strokeWidth="1.2" />
            {cylFibers(6, L, [-20, -16, -12, -8, -4, 0, 4, 8, 12, 16, 20], "#8C6B22", "#B9954A")}
            {face(0, R, 14)}
            {kr(92, 150, 15, 6)}
            {kr(18, 76, 15, 6)}
            {sut(`M18 15 C8 24 -8 16 -24 22`)}
            {sut(`M32 -15 C18 -28 -4 -24 -22 -32`)}
            {sut(`M150 15 C166 22 176 12 196 22`)}
            {sut(`M138 -15 C150 -30 172 -26 198 -34`)}
          </g>
        )}
        {hth && (
          <g>
            <rect x="38" y={-Rt} width="90" height={Rt * 2} fill="url(#hp-cylT)" stroke="#8F6C22" strokeWidth="1.2" />
            {cylFibers(40, 126, [-15, -11, -7, -3, 1, 5, 9, 13], "#8C6B22", "#B9954A")}
            <rect x="0" y={-R} width="44" height={R * 2} rx="3" fill="url(#hp-cylB)" stroke="#8F7F78" strokeWidth="1.2" />
            {cylFibers(6, 40, [-18, -11, -4, 4, 11, 18], "#8A7B6E", "#8A7B6E")}
            {face(0, R, 22)}
            {[14, 29].map((x) => <ellipse key={x} cx={x} cy="-4" rx="4.6" ry="5.2" fill="#2A2116" stroke="#FBF5E6" strokeWidth="1.1" />)}
            {sut(`M14 -4 C8 -22 -8 -28 -26 -24`)}
            {sut(`M29 -4 C24 -32 4 -40 -24 -36`)}
            <rect x="121" y={-R} width="44" height={R * 2} rx="3" fill="url(#hp-cylB)" stroke="#8F7F78" strokeWidth="1.2" />
            <path d={`M44 ${-R} V${R}`} stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
            <path d={`M121 ${-R} V${R}`} stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
            <ellipse cx="165" cy="0" rx="6" ry={R} fill="url(#hp-face)" stroke="#8F7F78" strokeWidth="1.3" />
            {[138, 153].map((x) => <ellipse key={x} cx={x} cy="-4" rx="4.6" ry="5.2" fill="#2A2116" stroke="#FBF5E6" strokeWidth="1.1" />)}
            {sut(`M138 -4 C140 -26 160 -36 188 -30`)}
            {sut(`M153 -4 C156 -38 176 -52 200 -46`)}
          </g>
        )}
      </g>
    </g>
  );
}

function BrandMark({ size = 34 }) {
  return <img src="/icon-192.png" width={size} height={size} alt="" aria-hidden="true" style={{ display: "block", borderRadius: Math.round(size * 0.22) }} />;
}

/* ───────── Fotos propias (las imágenes viven en /public/img del repositorio) ───────── */

const FOTOS = {
  cuad: [
    { src: "/img/public/img/cuadricipital-1.webp", cap: "Injerto cuadricipital armado, medido junto a la regla." },
    { src: "/img/public/img/cuadricipital-2.webp", cap: "Control del injerto con tracción de las suturas." },
    { src: "/img/public/img/cuadricipital-3.webp", cap: "Injerto completo, con ambos extremos suturados." },
    { src: "/img/public/img/cuadricipital-boton.webp", cap: "Injerto con botón cortical y su lazo de suspensión." },
  ],
  isq: [
    { src: "/img/public/img/isquiotibiales-tabla.webp", cap: "Tendones isquiotibiales sobre la tabla de armado. En el vaso: solución fisiológica con 1 g de vancomicina en 100 ml, para profilaxis antibiótica del injerto." },
    { src: "/img/public/img/isquiotibiales-armado-1.webp", cap: "Injerto de isquiotibiales plegado y suturado, medido con regla." },
    { src: "/img/public/img/isquiotibiales-armado-2.webp", cap: "Control de la longitud del injerto armado." },
    { src: "/img/public/img/isquiotibiales-armado-3.webp", cap: "Verificación del injerto antes de pasar al botón." },
    { src: "/img/public/img/isquiotibiales-gasa.webp", cap: "Injerto protegido con gasa sobre la tabla, con los botones de fijación preparados." },
    { src: "/img/public/img/lca-segmentos.webp", cap: "Protección del tendón frente al tornillo de interferencia en el túnel femoral. Los extremos en rojo (3 cm y 2 cm) van dentro de los túneles y el segmento azul (3 cm) queda en posición intraarticular. El mismo criterio se aplica al hueso-tendón-hueso cuando hay más de 4 cm de tendón entre taco y taco." },
    { src: "/img/public/img/fluoro-ap.webp", cap: "Fluoroscopía de frente: LCA all-inside con fijación bicortical con botones, que respeta la fisis (paciente pediátrico)." },
    { src: "/img/public/img/fluoro-lateral.webp", cap: "Fluoroscopía de perfil de la misma técnica: botones femoral y tibial por fuera de la fisis." },
  ],
  "lcp-no-anat": [
    { src: "/img/public/img/pcl-aloinjertos-tibial.webp", cap: "Técnica 1 con aloinjertos de tendón tibial anterior: injerto corto para el LCP (arriba) y largo para la tenodesis (abajo). Fuente: Arthroscopy Techniques 2025;14(1):103167. Reproducida con autorización de los autores." },
    { src: "/img/public/img/pcl-autoinjertos-isquios.webp", cap: "Técnica 1 con autoinjertos de isquiotibiales: injerto corto para el LCP (arriba) y largo para la tenodesis (abajo), con los extremos preparados. Fuente: Arthroscopy Techniques 2025;14(1):103167. Reproducida con autorización de los autores." },
    { src: "/img/public/img/pcl-aquiles-1.webp", cap: "Técnica 2: aloinjerto de tendón de Aquiles tal como lo entrega el banco de tejidos, con su taco óseo. Fuente: Arthroscopy Techniques 2025;14(1):103167. Reproducida con autorización de los autores." },
    { src: "/img/public/img/pcl-aquiles-2.webp", cap: "Se retira el taco óseo y se divide el injerto para obtener la forma de Y: la rama común va en la tibia. Fuente: Arthroscopy Techniques 2025;14(1):103167. Reproducida con autorización de los autores." },
    { src: "/img/public/img/pcl-aquiles-3.webp", cap: "Extremos de las dos ramas del injerto en Y preparados con suturas de alta resistencia. Fuente: Arthroscopy Techniques 2025;14(1):103167. Reproducida con autorización de los autores." },
    { src: "/img/public/img/pcl-fluoro-tibial.webp", cap: "Fluoroscopía sagital de rodilla izquierda a 90° de flexión: guía de LCP y clavija antes de hacer el túnel tibial. Fuente: Arthroscopy Techniques 2025;14(1):103167. Reproducida con autorización de los autores." },
    { src: "/img/public/img/pcl-artro-tunel-tibial.webp", cap: "Vista desde el portal posteromedial (rodilla derecha): ambos injertos salen del túnel tibial. El de tenodesis (PLT) sube por detrás del cóndilo femoral lateral y el del LCP (PCL) va hacia la pared lateral del cóndilo medial. Las etiquetas de la imagen están en inglés. Fuente: Arthroscopy Techniques 2025;14(1):103167. Reproducida con autorización de los autores." },
    { src: "/img/public/img/pcl-artro-over-the-top.webp", cap: "Vista desde el portal anterolateral (rodilla derecha, lesión combinada de LCA y LCP): el LCP ya está en su túnel femoral y el injerto de tenodesis (PLT) sale por detrás del cóndilo femoral lateral (LFC). Etiquetas en inglés. Fuente: Arthroscopy Techniques 2025;14(1):103167. Reproducida con autorización de los autores." },
    { src: "/img/public/img/pcl-rx-ap.webp", cap: "Radiografía postoperatoria inmediata de un LCP aislado (rodilla izquierda), de frente: tornillos de interferencia y tenodesis fijada con grapa en el fémur. Fuente: Arthroscopy Techniques 2025;14(1):103167. Reproducida con autorización de los autores." },
    { src: "/img/public/img/pcl-rx-lateral.webp", cap: "Misma rodilla, de perfil: grapa en la cortical lateral del fémur y tornillo de interferencia en la tibia. Fuente: Arthroscopy Techniques 2025;14(1):103167. Reproducida con autorización de los autores." },
  ],
  alo: [
    { src: "/img/public/img/aquiles-banco.webp", cap: "Aloinjerto de tendón de Aquiles tal como llega del banco: el taco de calcáneo es pequeño y el tendón se abre en abanico, mucho más ancho que el hueso. Regla de referencia." },
    { src: "/img/public/img/aquiles-abierto.webp", cap: "Aquiles abierto, con el taco óseo arriba, junto a una tira angosta de tendón. A la derecha, el instrumental de la mesa." },
  ],
  hth: [
    { src: "/img/public/img/hth.webp", cap: "Injerto hueso-tendón-hueso con ambos tacos óseos perforados y suturas pasadas." },
  ],
};

function Fotos({ id }) {
  const lista = FOTOS[id] || [];
  const [i, setI] = useState(0);
  const f = lista[Math.min(i, lista.length - 1)];
  if (!f) return null;
  return (
    <figure className="gi-photo">
      <a className="gi-photo-frame" href={f.src} target="_blank" rel="noopener noreferrer" aria-label="Abrir la foto en tamaño completo">
        <img src={f.src} alt={f.cap} loading="lazy" decoding="async" />
      </a>
      <figcaption className="gi-photo-cap">{f.cap}</figcaption>
      {lista.length > 1 && (
        <div className="gi-thumbs" role="group" aria-label="Fotos de esta técnica">
          {lista.map((x, k) => (
            <button key={x.src} className="gi-thumb" aria-current={k === i} aria-label={`Foto ${k + 1} de ${lista.length}`} onClick={() => setI(k)}>
              <img src={x.src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}


/* ───────── Interfaz ───────── */

const VIEWS = [
  { id: "inicio", label: "Inicio" },
  { id: "tecnicas", label: "Técnicas" },
  { id: "calculadora", label: "Calculadora" },
  { id: "implantes", label: "Implantes" },
  { id: "papers", label: "Papers" },
];

function Header({ view, setView }) {
  return (
    <header className="gi-header">
      <div className="gi-header-in">
        <button className="gi-brand" onClick={() => setView("inicio")} aria-label="Ir al inicio">
          <BrandMark />
          <span className="gi-brand-name">Graftia <span className="gi-brand-ortho">Ortho</span></span>
          <span className="gi-brand-tag">guía de injertos</span>
        </button>
        <nav className="gi-nav" aria-label="Secciones">
          {VIEWS.map((v) => (
            <button key={v.id} onClick={() => setView(v.id)} aria-current={view === v.id ? "page" : undefined}>
              {v.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

function MiniGauge() {
  return (
    <svg viewBox="0 0 320 200" className="gi-plate" role="img" aria-label="Calibrador con anillos de referencia">
      <rect width="320" height="200" fill={C.drape} />
      <rect width="320" height="200" fill="url(#gi-grid)" />
      {[28, 44, 60, 76].map((r) => (
        <circle key={r} cx="160" cy="100" r={r} fill="none" stroke={C.steelDark} strokeWidth="1.2" strokeDasharray="3 4" />
      ))}
      <circle cx="160" cy="100" r="50" fill={C.tendon} stroke={C.violet} strokeWidth="2.2" />
      <text x="160" y="108" textAnchor="middle" fontSize="24" fontWeight="800" fill={C.violet} fontFamily="'Bricolage Grotesque',sans-serif">Ø 9</text>
    </svg>
  );
}

function PapersThumb() {
  return (
    <svg viewBox="0 0 320 200" className="gi-plate" role="img" aria-label="Fichas de artículos">
      <rect width="320" height="200" fill={C.drape} />
      <rect width="320" height="200" fill="url(#gi-grid)" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${52 + i * 12} ${34 + i * 20})`}>
          <rect width="190" height="72" rx="8" fill={C.paper} stroke={C.lineDeep} strokeWidth="1.4" />
          <rect x="14" y="14" width="110" height="7" rx="3" fill={C.ink} opacity="0.8" />
          <rect x="14" y="30" width="150" height="5" rx="2.5" fill={C.steel} />
          <rect x="14" y="42" width="130" height="5" rx="2.5" fill={C.steel} />
          <rect x="14" y="56" width="40" height="8" rx="4" fill={C.violetSoft} stroke={C.violet} strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}

function PaperCard({ p }) {
  return (
    <article className={`gi-paper ${p.nuevo ? "gi-paper-new" : ""}`}>
      <div style={{ display: "flex", gap: 12, justifyContent: "space-between", alignItems: "flex-start" }}>
        <h3>{p.titulo}</h3>
        {p.nuevo && <span className="gi-chip" style={{ flexShrink: 0 }}>Nuevo</span>}
      </div>
      <div className="gi-meta">{p.revista} · {p.fecha}</div>
      <p className="gi-card-text" style={{ marginTop: 10, fontSize: "0.97rem", color: C.ink }}>{p.resumen}</p>
      <div className="gi-tags">
        {p.tags.map((t) => <span key={t} className="gi-chip gi-chip-plain">{t}</span>)}
      </div>
      {p.url && (
        <a href={p.url} target="_blank" rel="noopener noreferrer" className="gi-link">
          Ver original <ExternalLink size={14} />
        </a>
      )}
    </article>
  );
}

function Inicio({ setView, goTec }) {
  const latest = useMemo(() => PAPERS_ORDENADOS.slice(0, 5), []);
  const cats = [
    { id: "lca", label: "LCA", thumb: <PlateFootprint compact /> },
    { id: "lcp", label: "LCP", thumb: <PlateTenodesisLCP /> },
    { id: "lci", label: "Colateral interno", thumb: <PlateKneeMedial /> },
    { id: "lce", label: "Colateral externo", thumb: <PlateKneeLateral /> },
    { id: "otras", label: "Otras aumentaciones", thumb: <PlateTape /> },
  ];
  const areas = [
    { id: "tecnicas", title: "Técnicas de injerto", text: "Cómo se arma cada injerto en la mesa, paso a paso, para LCA, LCP, colaterales y aumentaciones.", thumb: <GraftPlate id="isq" /> },
    { id: "calculadora", title: "Calculadora de diámetro", text: "Estimá el diámetro combinado según la cantidad de hebras y su grosor.", thumb: <MiniGauge /> },
    { id: "implantes", title: "Comparador de implantes", text: "Tornillos, botones, anclas y grapas: ventajas y consideraciones, lado a lado.", thumb: <ImplantRow /> },
    { id: "papers", title: "Papers y actualizaciones", text: "Literatura reciente resumida en español, con enlace a la fuente original.", thumb: <PapersThumb /> },
  ];
  return (
    <div>
      <section className="gi-hero">
        <div>
          <h1 className="gi-h1">Cada injerto, medido y armado paso a paso.</h1>
          <p className="gi-lead">
            Técnicas de armado, calculadora de diámetro, comparador de implantes y literatura actualizada sobre LCA, LCP, colaterales y otras aumentaciones. En español y en un solo lugar.
          </p>
          <div className="gi-cta">
            <button className="gi-btn gi-btn-primary" onClick={() => setView("tecnicas")}>Ver técnicas <ArrowRight size={18} /></button>
            <button className="gi-btn gi-btn-ghost" onClick={() => setView("calculadora")}>Calcular diámetro</button>
          </div>
        </div>
        <HeroPlate />
      </section>

      <section className="gi-cats" aria-label="Técnicas por ligamento">
        {cats.map((c) => (
          <button key={c.id} className="gi-cat" onClick={() => goTec(c.id)}>
            <div className="gi-cat-img">{c.thumb}</div>
            <span>{c.label}</span>
          </button>
        ))}
      </section>

      <section className="gi-section">
        <h2 className="gi-h2">Qué vas a encontrar</h2>
        <div className="gi-grid gi-grid-4">
          {areas.map((a) => (
            <button key={a.id} className="gi-card-btn" onClick={() => setView(a.id)}>
              {a.thumb}
              <div className="gi-card-body">
                <h3 className="gi-card-title">{a.title}</h3>
                <p className="gi-card-text">{a.text}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="gi-section">
        <h2 className="gi-h2">Novedades</h2>
        <p className="gi-sub">Los últimos papers que se incorporaron a la guía.</p>
        <ul className="gi-news">
          {latest.map((p, i) => (
            <li key={i}>
              <div className="gi-news-ico" aria-hidden="true"><FileText size={20} /></div>
              <div>
                {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="gi-news-title">{p.titulo}</a> : <span className="gi-news-title">{p.titulo}</span>}
                <div className="gi-meta">{p.revista} · {p.fecha}</div>
              </div>
            </li>
          ))}
        </ul>
        <button className="gi-btn gi-btn-ghost" style={{ marginTop: 18 }} onClick={() => setView("papers")}>Ver todos los papers</button>
      </section>

      <section className="gi-section" id="planes">
        <h2 className="gi-h2">Planes y precios</h2>
        <p className="gi-sub">Acceso completo a todas las fichas de armado de injertos, con una suscripción mensual.</p>
        <div className="gi-plan">
          <h3>Acceso completo</h3>
          <div className="gi-plan-precio">USD 2,99 <span>por mes</span></div>
          <ul>
            <li>Todas las fichas: pasos de armado, fotos, variantes de fijación, comparativas y capítulos.</li>
            <li>Se renueva cada mes. Cancelás cuando quieras y conservás el acceso hasta el final del período pagado.</li>
            <li>Reembolso total en los primeros 10 días.</li>
            <li>La calculadora, el comparador, los papers y las técnicas de hueso-tendón-hueso e isquiotibiales siguen abiertos.</li>
          </ul>
          <p className="gi-plan-nota">Podés pagar en pesos con Mercado Pago (el monto sigue al dólar oficial y lo ves antes de confirmar) o en dólares con tarjeta. Los impuestos que correspondan se muestran antes de pagar.</p>
        </div>
      </section>

    </div>
  );
}

function ImplantRow() {
  return (
    <svg viewBox="0 0 320 200" className="gi-plate" role="img" aria-label="Tornillo, botón y ancla">
      <rect width="320" height="200" fill={C.drape} />
      <rect width="320" height="200" fill="url(#gi-grid)" />
      <g transform="translate(6 40) scale(0.9)"><ImplantInner kind="Tornillo interferencial metálico" /></g>
      <g transform="translate(112 40) scale(0.9)"><ImplantInner kind="Botón cortical" /></g>
      <g transform="translate(218 40) scale(0.9)"><ImplantInner kind="Ancla de sutura" /></g>
    </svg>
  );
}

function ImplantInner({ kind }) {
  // reutiliza el ícono completo recortado: se dibuja en un svg anidado
  return (
    <svg width="110" height="110" viewBox="0 0 120 120" overflow="visible">
      <ImplantBody nombre={kind} />
    </svg>
  );
}

function LigamentoFilter({ selected, setSelected }) {
  return (
    <div className="gi-filters" role="group" aria-label="Filtrar por ligamento">
      {LIGAMENTOS.map((l) => (
        <button key={l.id} className="gi-filter" aria-pressed={selected === l.id} onClick={() => setSelected(l.id)}>
          {l.label}
        </button>
      ))}
    </div>
  );
}

/* ───────── Capítulo extra: tenodesis posterolateral (PLT) ───────── */

const PLT_BARS = [
  { k: "A", nombre: "Rodilla intacta (control)", cls: "ctl", er: [13.2, 1.6], ttp: [3.5, 0.6] },
  { k: "C", nombre: "LCP lesionado (aislado)", cls: "les", er: [19.1, 1.2], ttp: [10.1, 1.2] },
  { k: "D", nombre: "LCP + esquina posterolateral lesionados", cls: "les", er: [30.4, 0.8], ttp: [10.3, 0.8] },
  { k: "D2", nombre: "… + monobanda", cls: "rec", er: [26.4, 0.6], ttp: [4.3, 0.6] },
  { k: "D3", nombre: "… + doble banda", cls: "rec", er: [22.8, 0.4], ttp: [3.6, 0.3] },
  { k: "D4", nombre: "… + monobanda + tenodesis", cls: "plt", er: [12.8, 0.7], ttp: [3.3, 0.7] },
  { k: "D5", nombre: "… + doble banda + tenodesis", cls: "plt", er: [12.5, 0.3], ttp: [3.2, 0.3] },
];

const PLT_TABLA = [
  ["Rodilla intacta (control)", "12,2 ± 1,5", "13,2 ± 1,6", "2,1 ± 0,5", "3,5 ± 0,6", "—"],
  ["Esquina posterolateral lesionada (aislada)", "25,4 ± 0,4", "27,0 ± 0,8", "2,7 ± 0,4", "3,7 ± 0,8", "Traslación"],
  ["LCP lesionado (aislado)", "17,3 ± 0,8", "19,1 ± 1,2", "6,8 ± 0,8", "10,1 ± 1,2", "Ninguna"],
  ["LCP aislado + monobanda", "16,4 ± 0,5", "17,2 ± 0,7", "3,2 ± 0,6", "4,2 ± 0,7", "Ninguna"],
  ["LCP aislado + doble banda", "14,9 ± 0,3", "16,1 ± 0,5", "2,6 ± 0,3", "3,7 ± 0,5", "Rotación y traslación"],
  ["LCP aislado + monobanda + tenodesis", "12,1 ± 0,3", "12,9 ± 0,5", "2,1 ± 0,3", "3,4 ± 0,5", "Rotación y traslación"],
  ["LCP aislado + doble banda + tenodesis", "11,3 ± 0,4", "12,3 ± 0,5", "2,0 ± 0,4", "3,1 ± 0,6", "Rotación y traslación"],
  ["LCP + esquina posterolateral lesionados", "27,3 ± 0,7", "30,4 ± 0,8", "6,9 ± 0,7", "10,3 ± 0,8", "Ninguna"],
  ["… + monobanda", "24,2 ± 0,6", "26,4 ± 0,6", "3,4 ± 0,5", "4,3 ± 0,6", "Ninguna"],
  ["… + doble banda", "20,4 ± 0,3", "22,8 ± 0,4", "2,7 ± 0,6", "3,6 ± 0,3", "Traslación"],
  ["… + monobanda + tenodesis", "12,4 ± 0,6", "12,8 ± 0,7", "2,2 ± 0,6", "3,3 ± 0,7", "Rotación y traslación"],
  ["… + doble banda + tenodesis", "11,8 ± 0,6", "12,5 ± 0,3", "1,9 ± 0,6", "3,2 ± 0,3", "Rotación y traslación"],
];

function PltBars({ titulo, unidad, campo, max }) {
  const ctl = PLT_BARS[0][campo][0];
  const fmt = (n) => n.toFixed(1).replace(".", ",");
  return (
    <figure className="gi-plt-fig">
      <figcaption className="gi-plt-cap">{titulo}</figcaption>
      <div className="gi-plt-rows" role="list">
        {PLT_BARS.map((r) => {
          const [v, sd] = r[campo];
          return (
            <div className="gi-plt-row" role="listitem" key={r.k} title={`${r.nombre}: ${fmt(v)} ± ${fmt(sd)} ${unidad}`}>
              <span className="gi-plt-name">{r.nombre}</span>
              <span className="gi-plt-track">
                <span className={`gi-plt-bar gi-plt-${r.cls}`} style={{ width: `${(v / max) * 100}%` }} />
                <span className="gi-plt-ref" style={{ left: `${(ctl / max) * 100}%` }} aria-hidden="true" />
                <span className="gi-plt-val" style={{ left: `calc(${(v / max) * 100}% + 8px)` }}>{fmt(v)} {unidad}</span>
              </span>
            </div>
          );
        })}
      </div>
    </figure>
  );
}

function CapituloPLT({ onVerTecnica }) {
  return (
    <section id="capitulo-plt" className="gi-panel gi-plt" aria-labelledby="plt-h">
      <span className="gi-chip">Capítulo extra</span>
      <h2 id="plt-h" className="gi-h2" style={{ marginTop: 10 }}>Tenodesis posterolateral (PLT) en la reconstrucción de LCP</h2>
      <p className="gi-sub">Qué es, por qué se propone y qué mostró el primer estudio biomecánico en rodillas de cadáver (2026).</p>

      <h3 className="gi-plt-h3">Qué es</h3>
      <p>Es un injerto no anatómico que comparte el túnel tibial del LCP, rodea por detrás el cóndilo femoral lateral (pasa de intraarticular a extraarticular, “over-the-top”) y se fija en el epicóndilo lateral. Su objetivo es sumar control de la rotación externa de la tibia. Aplica a la reconstrucción de LCP la misma idea que la tenodesis lateral extraarticular en LCA.</p>

      <h3 className="gi-plt-h3">Por qué se propone</h3>
      <p>El LCP controla la traslación posterior y también la rotación externa, junto con la esquina posterolateral. La inestabilidad posterior o posterolateral residual es la complicación más reportada después de reconstruir el LCP. La tenodesis se plantea para reconstrucciones primarias de LCP en rupturas grado III, aisladas o con lesión baja de la esquina posterolateral (Fanelli tipo A: lesión del tendón poplíteo y del ligamento poplitoperoneo).</p>

      <h3 className="gi-plt-h3">Qué mostró el estudio biomecánico</h3>
      <p className="gi-note" style={{ marginTop: 0 }}>24 rodillas humanas de cadáver (embalsamadas por el método de Thiel). Se midió a 90° de flexión la rotación externa y la traslación tibial posterior en cada etapa. Los injertos fueron tendones flexores porcinos. La línea punteada marca el valor de la rodilla intacta.</p>
      <div className="gi-plt-charts">
        <PltBars titulo="Rotación externa de la tibia a 90°" unidad="°" campo="er" max={38} />
        <PltBars titulo="Traslación tibial posterior a 90°" unidad="mm" campo="ttp" max={15.5} />
      </div>
      <div className="gi-plt-leg" aria-hidden="true">
        <span><i className="gi-plt-sw gi-plt-ctl" /> Intacta</span>
        <span><i className="gi-plt-sw gi-plt-les" /> Lesionada</span>
        <span><i className="gi-plt-sw gi-plt-rec" /> Reconstruida sin tenodesis</span>
        <span><i className="gi-plt-sw gi-plt-plt" /> Reconstruida con tenodesis</span>
      </div>
      <ul className="gi-plt-list">
        <li>Con la lesión combinada del LCP y la esquina posterolateral, la rotación externa fue la mayor: 30,4° contra 13,2° de la rodilla intacta.</li>
        <li>La monobanda o la doble banda solas mejoraron la rotación, pero con la lesión combinada quedó rotación residual (26,4° y 22,8°).</li>
        <li>Al sumar la tenodesis, con monobanda o con doble banda, la rotación externa y la traslación posterior quedaron sin diferencia estadística con la rodilla intacta (12,8° y 12,5° a 90°).</li>
        <li>El aporte de la tenodesis fue sobre todo rotacional. La traslación posterior ya estaba bien controlada por la reconstrucción.</li>
      </ul>
      <details className="gi-more" style={{ marginTop: 14 }}>
        <summary>Ver todos los valores (30° y 90° de flexión)</summary>
        <div className="gi-plt-tablewrap">
          <table className="gi-plt-table">
            <thead>
              <tr><th>Grupo</th><th>Rotación externa 30° (°)</th><th>Rotación externa 90° (°)</th><th>Traslación posterior 30° (mm)</th><th>Traslación posterior 90° (mm)</th><th>Sin diferencia con la intacta</th></tr>
            </thead>
            <tbody>
              {PLT_TABLA.map((r) => (
                <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="gi-note" style={{ margin: "10px 14px 14px" }}>Media ± desvío estándar. Los valores de rotación son magnitudes de rotación externa (el artículo los informa con signo negativo). Última columna: variables sin diferencia significativa con la rodilla intacta (p &gt; 0,05).</p>
      </details>

      <h3 className="gi-plt-h3">Cómo se armó en el estudio</h3>
      <ul className="gi-plt-list">
        <li>Injerto en Y: tendón común de 12 mm en la tibia, 9 mm para el LCP y al menos 6 mm para la tenodesis, con 16 cm de largo total. En el grupo con tenodesis el túnel tibial se llevó a 12 mm para alojar los dos extremos.</li>
        <li>Fijación con tornillos de interferencia del mismo diámetro que el túnel (20 mm de largo). Orden: LCP en el fémur, injerto común en la tibia y, al final, la tenodesis con la rodilla en extensión.</li>
        <li>Punto femoral de la tenodesis: 3 mm distal y 3 mm anterior al epicóndilo lateral (a la altura del surco poplíteo), con grapa de bajo perfil o tornillo de interferencia.</li>
      </ul>

      <h3 className="gi-plt-h3">Límites de la evidencia</h3>
      <ul className="gi-plt-list">
        <li>Es un estudio de cadáver: no evalúa cicatrización del injerto ni su remodelación en el tiempo.</li>
        <li>Se usaron rodillas embalsamadas e injertos porcinos, y no se calculó el tamaño de la muestra (unas 6 rodillas por subgrupo).</li>
        <li>Todavía no hay series clínicas publicadas de esta técnica. Los propios autores piden estudios clínicos con seguimiento para descartar efectos adversos.</li>
      </ul>

      <div className="gi-cta" style={{ marginTop: 18 }}>
        <button className="gi-btn gi-btn-primary" onClick={onVerTecnica}>Ver la técnica paso a paso <ArrowRight size={16} /></button>
        <a className="gi-btn gi-btn-ghost" href="https://doi.org/10.1177/23259671261442599" target="_blank" rel="noopener noreferrer">Ver el estudio <ExternalLink size={14} /></a>
      </div>
      <p className="gi-note">Fuente: Orthop J Sports Med 2026;14(6):23259671261442599 (acceso abierto). El gráfico es propio, hecho con los valores del artículo.</p>
    </section>
  );
}

function Tecnicas({ ligInicial = "todos" }) {
  const [open, setOpen] = useState(ligInicial === "lcp" ? "lcp-sb" : "hth");
  const [vista, setVista] = useState({});
  const [ligamento, setLigamento] = useState(ligInicial);
  const { premium } = useAcceso();
  const bloqueada = (g) => !premium && !GRATIS.includes(g.id);
  const filtered = useMemo(() => {
    const l = ligamento === "todos" ? GRAFTS : GRAFTS.filter((g) => g.ligamentos.includes(ligamento));
    return ligamento === "lcp" ? [...l].sort((a, b) => (b.destacado ? 1 : 0) - (a.destacado ? 1 : 0)) : l;
  }, [ligamento]);

  return (
    <div>
      <h1 className="gi-h2" style={{ fontSize: "clamp(1.8rem,4vw,2.5rem)" }}>Técnicas de armado de injerto</h1>
      <p className="gi-sub">Pasos de preparación en mesa y diámetro objetivo, por tipo de injerto y ligamento. Tocá una técnica para ver el detalle.</p>
      <LigamentoFilter selected={ligamento} setSelected={setLigamento} />
      {ligamento === "lcp" && (premium ? <ComparativaLCP /> : <PanelAcceso compacto titulo="La comparativa monobanda y doble banda es parte del acceso completo" />)}
      <div className="gi-grid">
        {filtered.map((g) => {
          const isOpen = open === g.id;
          if (!isOpen) {
            return (
              <button key={g.id} id={"tec-" + g.id} className="gi-card-btn" onClick={() => setOpen(g.id)} aria-expanded="false">
                <GraftPlate id={g.id} />
                <div className="gi-card-body">
                  <h3 className="gi-card-title">{g.nombre}</h3>
                  <p className="gi-card-text">{g.resumen}</p>
                  <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span className="gi-chip">Ø {g.diametro}</span>
                    {bloqueada(g) && <span className="gi-chip gi-chip-lock"><Lock size={12} aria-hidden="true" /> Acceso completo</span>}
                    {FOTOS[g.id] && <span className="gi-photo-badge"><Camera size={14} /> {FOTOS[g.id].length} {FOTOS[g.id].length === 1 ? "foto" : "fotos"}</span>}
                    <span style={{ marginLeft: "auto", color: C.green, fontWeight: 600, fontSize: "0.88rem", display: "inline-flex", alignItems: "center", gap: 4 }}>
                      Ver pasos <Plus size={15} />
                    </span>
                  </div>
                </div>
              </button>
            );
          }
          const lock = bloqueada(g);
          return (
            <div key={g.id} id={"tec-" + g.id} className="gi-card gi-open">
              <div className="gi-open-in">
                <div className="gi-open-left">
                  {!lock && FOTOS[g.id] && (
                    <div className="gi-tabs" role="group" aria-label="Tipo de imagen">
                      <button className="gi-tab" aria-pressed={(vista[g.id] || "fotos") === "fotos"} onClick={() => setVista({ ...vista, [g.id]: "fotos" })}>Fotos ({FOTOS[g.id].length})</button>
                      <button className="gi-tab" aria-pressed={(vista[g.id] || "fotos") === "esquema"} onClick={() => setVista({ ...vista, [g.id]: "esquema" })}>Esquema</button>
                    </div>
                  )}
                  {!lock && FOTOS[g.id] && (vista[g.id] || "fotos") === "fotos" ? <Fotos id={g.id} /> : <GraftPlate id={g.id} />}
                  {!lock && <div className="gi-tip"><b>Tip: </b>{g.tip}</div>}
                  {!lock && g.video && (<p className="gi-video"><a href={g.video.url} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} aria-hidden="true" /> {g.video.label}</a><span>{g.video.nota}</span></p>)}
                  {!lock && g.ligamentos.includes("lca") && (
                    <details className="gi-more">
                      <summary>Dónde va el injerto: huella femoral del LCA</summary>
                      <PlateFootprint />
                    </details>
                  )}
                </div>
                <div className="gi-card-body" style={{ padding: "20px 22px 22px" }}>
                  <h3 className="gi-card-title" style={{ fontSize: "1.3rem" }}>{g.nombre}</h3>
                  <p className="gi-card-text">{g.resumen}</p>
                  <div style={{ marginTop: 10 }}><span className="gi-chip">Ø {g.diametro}</span></div>
                  {lock ? <PanelAcceso /> : (<>
                  <ol className="gi-steps">
                    {g.pasos.map((p, i) => <li key={i}><span>{p}</span></li>)}
                  </ol>
                  {g.variantes && <Variantes g={g} />}
                  </>)}
                  <button className="gi-btn gi-btn-ghost" style={{ marginTop: 16, padding: "8px 14px" }} onClick={() => setOpen(null)}>
                    <Minus size={16} /> Cerrar
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {ligamento === "lcp" && !premium && <PanelAcceso titulo="El capítulo de tenodesis posterolateral es parte del acceso completo" detalle="Qué es la PLT, por qué se propone y qué mostró el estudio biomecánico en cadáver (2026), con gráficos y tabla." />}
      {ligamento === "lcp" && premium && <CapituloPLT onVerTecnica={() => { setOpen("lcp-no-anat"); setTimeout(() => { const el = document.getElementById("tec-lcp-no-anat"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 80); }} />}
    </div>
  );
}

function Gauge({ combined }) {
  const rings = [6, 8, 10, 12, 14, 16, 18];
  const k = 8; // px de radio por mm de diámetro
  const r = Math.min((combined / 2) * (k * 2), 168);
  return (
    <svg viewBox="0 0 360 360" className="gi-plate" role="img" aria-label={`Diámetro combinado estimado: ${combined.toFixed(1)} milímetros`} style={{ borderRadius: 12 }}>
      <rect width="360" height="360" fill={C.drape} />
      <rect width="360" height="360" fill="url(#gi-grid)" />
      {rings.map((d) => (
        <circle key={d} cx="180" cy="180" r={d * k} fill="none" stroke={C.steelDark} strokeWidth="1.2" strokeDasharray="3 5" />
      ))}
      <circle cx="180" cy="180" r={r} fill={C.tendon} stroke={C.violet} strokeWidth="3" />
      {rings.map((d) => (
        <text key={d} x={180 + d * k * 0.707 + 3} y={180 - d * k * 0.707 - 3} fontSize="11" fontWeight="600" fill={C.inkSoft} stroke={C.drape} strokeWidth="3" paintOrder="stroke" fontFamily="'Schibsted Grotesk',sans-serif">{d}</text>
      ))}
      <text x="180" y="186" textAnchor="middle" fontSize="40" fontWeight="800" fill={C.violet} fontFamily="'Bricolage Grotesque',sans-serif">{combined.toFixed(1)}</text>
      <text x="180" y="208" textAnchor="middle" fontSize="14" fill={C.violet} fontFamily="'Schibsted Grotesk',sans-serif">mm de diámetro</text>
    </svg>
  );
}

function Calculadora() {
  const [strands, setStrands] = useState(4);
  const [diameter, setDiameter] = useState(5.5);
  const { area, combined, suggested } = useMemo(() => {
    const single = Math.PI * Math.pow(diameter / 2, 2);
    const total = single * strands;
    const comb = 2 * Math.sqrt(total / Math.PI);
    return { area: total, combined: comb, suggested: Math.round((comb + 0.5) * 2) / 2 };
  }, [strands, diameter]);

  return (
    <div>
      <h1 className="gi-h2" style={{ fontSize: "clamp(1.8rem,4vw,2.5rem)" }}>Calculadora de diámetro de injerto</h1>
      <p className="gi-sub">
        Estimación orientativa del diámetro combinado a partir del número de fascículos y su grosor promedio medido en mesa. Aplica a injertos de isquiotibiales usados en LCA, LCP o como fuente de aumentación en colaterales.
      </p>
      <div className="gi-calc">
        <div className="gi-panel">
          <label className="gi-label" htmlFor="gi-strands"><span>Fascículos</span><span>{strands}</span></label>
          <input id="gi-strands" className="gi-range" type="range" min="2" max="6" step="1" value={strands} onChange={(e) => setStrands(Number(e.target.value))} />
          <label className="gi-label" htmlFor="gi-diam"><span>Grosor promedio por hebra</span><span>{diameter.toFixed(1)} mm</span></label>
          <input id="gi-diam" className="gi-range" type="range" min="3.5" max="8" step="0.1" value={diameter} onChange={(e) => setDiameter(Number(e.target.value))} />
          <div className="gi-row"><span>Área total combinada</span><b>{area.toFixed(1)} mm²</b></div>
          <div className="gi-row gi-row-main"><span>Diámetro combinado estimado</span><b>{combined.toFixed(1)} mm</b></div>
          <div className="gi-row"><span>Túnel sugerido (+0,5 mm)</span><b>{suggested.toFixed(1)} mm</b></div>
          <p className="gi-note">Cálculo orientativo por suma de áreas circulares. Confirmá siempre el diámetro real con el calibrador en mesa antes de definir el túnel.</p>
        </div>
        <div className="gi-panel" style={{ padding: 14 }}>
          <Gauge combined={combined} />
          <p className="gi-note" style={{ margin: "10px 6px 0" }}>Los círculos punteados marcan referencias de 6 a 18 mm de diámetro.</p>
        </div>
      </div>
    </div>
  );
}

function Implantes() {
  return (
    <div>
      <h1 className="gi-h2" style={{ fontSize: "clamp(1.8rem,4vw,2.5rem)" }}>Comparador de sistemas de fijación</h1>
      <p className="gi-sub">Sistemas de fijación lado a lado, con su uso típico en LCA, LCP y aumentación de colaterales.</p>
      <div className="gi-papers">
        {IMPLANTES.map((imp, i) => (
          <article key={i} className="gi-impl">
            <ImplantIcon nombre={imp.nombre} />
            <div>
              <h3 className="gi-card-title">{imp.nombre}</h3>
              <div style={{ marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" }}>
                <span className="gi-chip">{imp.fijacion}</span>
              </div>
              <p className="gi-card-text">{imp.uso}</p>
              <div className="gi-impl-cols">
                <div className="gi-pro"><span className="gi-mini">Ventajas</span>{imp.ventajas}</div>
                <div className="gi-con"><span className="gi-mini">Consideraciones</span>{imp.consideraciones}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function Papers() {
  const [filter, setFilter] = useState(null);
  const ordered = useMemo(() => PAPERS_ORDENADOS, []);
  const topTags = useMemo(() => {
    const count = {};
    PAPERS.forEach((p) => p.tags.forEach((t) => { const k = t.toLowerCase(); count[k] = (count[k] || 0) + 1; }));
    return Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([t]) => t);
  }, []);
  const filtered = filter ? ordered.filter((p) => p.tags.some((t) => t.toLowerCase() === filter)) : ordered;

  return (
    <div>
      <h1 className="gi-h2" style={{ fontSize: "clamp(1.8rem,4vw,2.5rem)" }}>Papers y actualizaciones</h1>
      <p className="gi-sub">
        Literatura reciente sobre LCA, LCP, colaterales y otras aumentaciones, resumida en español. Cada artículo se revisa antes de publicarse y enlaza a su fuente original.
      </p>
      <div className="gi-filters" role="group" aria-label="Filtrar por tema">
        <button className="gi-filter" aria-pressed={filter === null} onClick={() => setFilter(null)}>Todos ({PAPERS.length})</button>
        {topTags.map((t) => (
          <button key={t} className="gi-filter" aria-pressed={filter === t} onClick={() => setFilter(t)}>{t}</button>
        ))}
      </div>
      <div className="gi-papers">
        {filtered.map((p, i) => <PaperCard key={i} p={p} />)}
      </div>
    </div>
  );
}

function PieAcceso() {
  const { premium, salir } = useAcceso();
  if (!PAYWALL_ACTIVO || !premium) return null;
  return <p className="gi-footer-acc">Acceso completo activo en este dispositivo. <button onClick={salir}>Cerrar acceso</button></p>;
}

export default function App() {
  const [view, setView] = useState("inicio");
  const [lig, setLig] = useState("todos");
  const [aviso, setAviso] = useState(() => { try { return new URLSearchParams(window.location.search).get("pago") === "ok"; } catch (e) { return false; } });
  useEffect(() => { if (aviso) { try { window.history.replaceState(null, "", window.location.pathname); } catch (e) {} } }, []);
  const nav = (v) => { if (v === "tecnicas") setLig("todos"); setView(v); };
  const goTec = (id) => { setLig(id); setView("tecnicas"); };
  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  const renderView = () => {
    switch (view) {
      case "tecnicas": return <Tecnicas key={lig} ligInicial={lig} />;
      case "calculadora": return <Calculadora />;
      case "implantes": return <Implantes />;
      case "papers": return <Papers />;
      default: return <Inicio setView={nav} goTec={goTec} />;
    }
  };

  return (
    <ProveedorAcceso>
    <div className="gi-app">
      <style>{CSS}</style>
      <div className="gi-util"><div className="gi-util-in"><span>Referencia técnica en español para instrumentación quirúrgica</span><span>Cada paper se revisa antes de publicarse</span></div></div>
      <Header view={view} setView={nav} />
      {aviso && (
        <div className="gi-aviso" role="status">
          <div className="gi-aviso-in">
            <span><b>¡Gracias por suscribirte!</b> Te enviamos tu código de acceso al email que usaste. Puede tardar unos minutos; revisá también la carpeta de spam. Después abrí cualquier ficha con candado y escribilo.</span>
            <button onClick={() => setAviso(false)} aria-label="Cerrar aviso">×</button>
          </div>
        </div>
      )}
      <main className="gi-main">{renderView()}</main>
      <footer className="gi-footer">
        <div className="gi-footer-in">
          <div>
            <div className="gi-footer-logo"><img src="/01%20jose%20cubilla%20IQ%20-%20elegido_Mesa%20de%20trabajo%202.png" alt="José Cubilla, instrumentador quirúrgico" width="129" height="34" /></div>
            <p>Graftia Ortho es un proyecto independiente de José Cubilla, instrumentador quirúrgico. Contenido basado en la literatura.</p>
            <PieAcceso />
            <div className="gi-legal">
              <a href="/terminos">Términos de servicio</a>
              <a href="/privacidad">Política de privacidad</a>
              <a href="/reembolsos">Política de reembolsos</a>
              <a href="mailto:contacto@guiadeinjertos.com">contacto@guiadeinjertos.com</a>
            </div>
          </div>
          <nav aria-label="Secciones del sitio">
            <h4>Secciones</h4>
            {VIEWS.map((v) => <button key={v.id} onClick={() => nav(v.id)}>{v.label}</button>)}
          </nav>
          <div>
            <h4>Aviso</h4>
            <p>Contenido de referencia para profesionales de la salud. No reemplaza el protocolo de tu institución ni el criterio del cirujano: verificá siempre antes de aplicar una técnica.</p>
          </div>
        </div>
      </footer>
    </div>
    </ProveedorAcceso>
  );
}
