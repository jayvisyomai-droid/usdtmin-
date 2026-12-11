import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'motion';

/* Open Peeps (CC0) crowd assets */
const ASSET = (id: string) =>
  `https://wbarljqnwyapytycfglm.supabase.co/storage/v1/object/public/canvas_assets/c5b084d7-d978-4942-8775-19c92226e9c1/${id}.svg`;

const PEEPS = [
  '381d6479-f5b5-49ca-82f3-474c87c62996',
  '9df39fca-20db-4273-bf7e-488d04a13321',
  '3c8ee64a-67b3-4a2c-84d5-c665c725e7c5',
  '3ccafa92-f479-4885-a6fb-0af92993b7f6',
  '735686b6-9bd5-4ab1-9fe6-59c50b5e2eb0',
  '3f775475-8920-4f55-b7c1-16bf192a0b1f',
  'b56ceaf5-7fb3-40a2-bb1a-d41c547c71ca',
  '4bd0452d-b321-4488-b57a-0c52dc73ceb1',
  '5d3553c5-a46f-4238-bcb5-02ff60b0f907',
  '6669baf9-e6d8-476b-abd4-e3d52517aee8',
  '2a2fffcb-9e4e-4610-a2ec-c2c334e29001',
  '742a5c0b-c77f-4ab3-96eb-dbca387f5ff8',
  'da0b3073-d6fd-46d2-a1f6-747fbfedf2b1',
  'd9738cd5-9685-47c4-9eab-e004c4d83776',
  '706557e0-8408-4b07-bcab-2968cf4c493e',
  '45a054f3-181d-4746-983d-12be5078e2f0',
  '38ab3806-883c-4868-9198-a1db96941d06',
  '6a165ed6-e6e5-4695-9aff-bd2cd51c4b1e',
  'c5d7e55b-3899-4297-8632-a5f6a186ac05',
  '25b3470e-e046-42f5-9b36-591d37e72d28',
].map(ASSET);

export type UsdtSignalEvent = {
  tag: string;
  tc: 'caution' | 'route' | 'plain';
  signal: string;
  lab: string;
  line: string;
  rtag: string;
  rc: 'caution' | 'route' | 'plain';
  reply: string;
};

const DEFAULT_USDT_EVENTS: UsdtSignalEvent[] = [
  {
    tag: '4H Session',
    tc: 'route',
    signal: 'Operator started a 4-Hour Cloud Session',
    lab: 'Server · UTC',
    line: 'Rewarded ad verified — crediting 1X rate...',
    rtag: 'Settled',
    rc: 'route',
    reply: '+100 Super Coins (Tier 2 · Simulated)',
  },
  {
    tag: '2X Booster',
    tc: 'caution',
    signal: 'Activated 60-Min 2X Speed Booster',
    lab: 'Boost · 2.0×',
    line: 'Doubling active mining yield window —',
    rtag: '2X Active',
    rc: 'caution',
    reply: '2X output running (4/day UTC cap)',
  },
  {
    tag: 'Check-In',
    tc: 'route',
    signal: 'Completed Day 7 Daily Streak Check-In',
    lab: 'Streak · 1.20×',
    line: '2 verified ads completed for streak —',
    rtag: 'Credited',
    rc: 'route',
    reply: '+60 Super Coins & 1.20× multiplier',
  },
  {
    tag: 'Mines 5×5',
    tc: 'caution',
    signal: 'Cashed out safe gems on 5×5 Mines',
    lab: 'Ledger · SC',
    line: 'Server-settled game payout —',
    rtag: 'Converted',
    rc: 'route',
    reply: '100,000 SC = 1.00 USDT (sim.)',
  },
  {
    tag: 'Referral',
    tc: 'plain',
    signal: 'Friend applied invite referral code',
    lab: 'Plan · 8.11 Gh/s',
    line: 'Granting 24h Rewarded Plan to both —',
    rtag: 'Boosted',
    rc: 'route',
    reply: '+8.11 Gh/s Speed Boost active (sim.)',
  },
];

const HERO_CSS = `
.usdt-rch {
  --base: #080d12;
  --surface: #111a22;
  --surface2: #18232d;
  --border: #22303d;
  --ac: 0, 214, 154;
  --route: rgb(var(--ac));
  --route2: #00afa0;
  --gold: #f5bd45;
  --ink: #f5f7fa;
  --ink2: #cbd5e1;
  --muted: #9aa8b5;
  position: relative;
  width: 100%;
  min-height: 820px;
  height: min(96vh, 920px);
  overflow: hidden;
  background: var(--base);
  color: var(--ink);
  border-bottom: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  align-items: center;
}
.usdt-rch, .usdt-rch * {
  box-sizing: border-box;
}
.usdt-rch .bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.usdt-rch .bg i {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0.16;
  will-change: transform;
}
.usdt-rch .b1 {
  left: -12%;
  top: 46%;
  width: 54%;
  height: 80%;
  background: #00d69a;
  animation: usdt-d1 24s ease-in-out infinite alternate;
}
.usdt-rch .b2 {
  left: 26%;
  top: 56%;
  width: 50%;
  height: 74%;
  background: #00afa0;
  animation: usdt-d2 28s ease-in-out infinite alternate;
}
.usdt-rch .b3 {
  right: -14%;
  top: 40%;
  width: 52%;
  height: 82%;
  background: #f5bd45;
  opacity: 0.08;
  animation: usdt-d3 26s ease-in-out infinite alternate;
}
.usdt-rch .grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(34, 48, 61, 0.22) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(34, 48, 61, 0.22) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.1));
}
.usdt-rch .dome {
  position: absolute;
  left: -26%;
  right: -26%;
  top: -54%;
  height: 108%;
  border-radius: 50%;
  background: radial-gradient(
    closest-side,
    rgba(17, 26, 34, 0.92) 58%,
    rgba(8, 13, 18, 0.72) 78%,
    rgba(8, 13, 18, 0) 100%
  );
}
@keyframes usdt-d1 { to { transform: translate(8%, -6%) scale(1.08); } }
@keyframes usdt-d2 { to { transform: translate(-7%, -5%) scale(1.1); } }
@keyframes usdt-d3 { to { transform: translate(-6%, 6%) scale(1.06); } }

.usdt-rch .fx {
  position: absolute;
  z-index: 4;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.usdt-rch .hero-content {
  position: relative;
  z-index: 7;
  width: 100%;
  max-width: 1040px;
  margin: 0 auto;
  padding: 52px 24px 0;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.usdt-rch .kick {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 7px 16px;
  border-radius: 999px;
  background: rgba(17, 26, 34, 0.9);
  border: 1px solid rgba(0, 214, 154, 0.35);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #00d69a;
}
.usdt-rch .kick i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--route);
  box-shadow: 0 0 0 4px rgba(var(--ac), 0.18);
}

.usdt-rch h1 {
  margin: 22px 0 0;
  font-size: clamp(2.25rem, 5vw, 4.15rem);
  line-height: 1.12;
  letter-spacing: -0.025em;
  font-weight: 700;
  color: var(--ink);
}
.usdt-rch h1 .w {
  display: inline-block;
}
.usdt-rch h1 em {
  font-style: italic;
  color: #00d69a;
}
.usdt-rch .ph {
  position: relative;
  white-space: nowrap;
}
.usdt-rch .ph::after {
  content: "";
  position: absolute;
  z-index: -1;
  left: -0.04em;
  right: -0.04em;
  bottom: 0.06em;
  height: 0.22em;
  border-radius: 0.08em;
  background: rgba(0, 214, 154, 0.25);
  transform: scaleX(0);
  transform-origin: 0 50%;
  opacity: 0;
}
.usdt-rch .ph.hit::after {
  animation: usdt-mark 1.8s cubic-bezier(0.5, 0, 0.2, 1);
}
.usdt-rch .ph.lit::after {
  transform: none;
  opacity: 1;
}
@keyframes usdt-mark {
  0% { transform: scaleX(0); opacity: 1; }
  28% { transform: scaleX(1); opacity: 1; }
  76% { transform: scaleX(1); opacity: 1; }
  100% { transform: scaleX(1); opacity: 0; }
}

.usdt-rch .lead {
  max-width: 660px;
  margin: 18px auto 0;
  font-size: clamp(0.95rem, 1.35vw, 1.0625rem);
  line-height: 1.65;
  color: var(--muted);
}

.usdt-rch .sim-pill {
  margin-top: 18px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 10px;
  background: rgba(17, 26, 34, 0.85);
  border: 1px solid rgba(245, 189, 69, 0.32);
  font-size: 12px;
  color: var(--muted);
}
.usdt-rch .sim-pill strong {
  color: #f5bd45;
}

.usdt-rch .ctas {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
}

.usdt-rch .beacon-wrap {
  position: relative;
  z-index: 6;
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.usdt-rch .beacon {
  width: 62px;
  height: 62px;
  position: relative;
}
.usdt-rch .btile {
  width: 100%;
  height: 100%;
  border-radius: 18px;
  background: linear-gradient(135deg, #111a22 0%, #18232d 100%);
  border: 1.5px solid rgba(0, 214, 154, 0.65);
  display: grid;
  place-items: center;
  padding: 5px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.14),
    0 0 0 6px rgba(0, 214, 154, 0.1),
    0 18px 34px -10px rgba(0, 214, 154, 0.45);
}
.usdt-rch .btile img {
  width: 100%;
  height: 100%;
  border-radius: 12px;
  object-fit: cover;
  display: block;
}

.usdt-rch .compose {
  position: relative;
  z-index: 6;
  margin-top: 12px;
  height: 30px;
  pointer-events: none;
  display: flex;
  justify-content: center;
}
.usdt-rch .cbox {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 30px;
  padding: 0 13px 0 5px;
  border-radius: 999px;
  background: rgba(17, 26, 34, 0.96);
  border: 1px solid #22303d;
  box-shadow: 0 14px 30px -12px rgba(0, 0, 0, 0.65);
  font-size: 12.5px;
  color: var(--ink);
  white-space: nowrap;
  transform: scale(0);
  transform-origin: 50% 0;
}
.usdt-rch .cbox .lab {
  height: 20px;
  padding: 0 8px;
  border-radius: 999px;
  background: rgba(0, 214, 154, 0.14);
  color: #00d69a;
  font: 600 11px/20px "JetBrains Mono", ui-monospace, monospace;
}
.usdt-rch .caret {
  width: 1.5px;
  height: 14px;
  margin-left: -4px;
  background: var(--route);
  animation: usdt-blink 1s steps(1) infinite;
}
@keyframes usdt-blink { 50% { opacity: 0; } }

.usdt-rch .crowd {
  position: relative;
  z-index: 2;
  width: 100%;
  flex: 1;
  min-height: 360px;
  pointer-events: none;
}
.usdt-rch .pw {
  position: absolute;
  left: 0;
}
.usdt-rch .pe {
  width: 100%;
  height: 100%;
  will-change: transform;
  transform-origin: 50% 88%;
}
.usdt-rch .hp {
  position: relative;
  width: 100%;
  height: 100%;
}
.usdt-rch .pw img {
  display: block;
  width: 100%;
  height: 100%;
  transition: filter 0.45s, opacity 0.45s, transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.usdt-rch .ok {
  position: absolute;
  left: 64%;
  top: 8%;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--route);
  box-shadow: 0 0 0 2.5px #080d12, 0 6px 12px -4px rgba(var(--ac), 0.7);
  display: grid;
  place-items: center;
  transform: scale(0);
  transition: transform 0.45s cubic-bezier(0.3, 1.7, 0.5, 1);
}
.usdt-rch .ok svg {
  width: 13px;
  height: 13px;
}
.usdt-rch .pw.done .ok {
  transform: scale(1);
}

.usdt-rch .tip {
  position: absolute;
  z-index: 8;
  left: 0;
  top: 0;
  pointer-events: none;
  will-change: transform;
}
.usdt-rch .tip .cen {
  position: relative;
  transform: translate(-50%, -100%);
  width: max-content;
  max-width: calc(100vw - 24px);
}
.usdt-rch .tbox {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding: 5px 12px 5px 7px;
  border-radius: 12px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.72);
  color: var(--ink);
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  transform: scale(0);
  transform-origin: 50% 100%;
}
.usdt-rch .tbox::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -5px;
  width: 9px;
  height: 9px;
  margin-left: -5px;
  background: var(--surface);
  border-right: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  transform: rotate(45deg);
}
.usdt-rch .tbox.reply {
  font-weight: 500;
  border-color: rgba(0, 214, 154, 0.4);
}
.usdt-rch .tg {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 7px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
}
.usdt-rch .tg.caution {
  color: #f5bd45;
  background: rgba(245, 189, 69, 0.14);
}
.usdt-rch .tg.route {
  color: #00d69a;
  background: rgba(0, 214, 154, 0.16);
}
.usdt-rch .tg.plain {
  color: #cbd5e1;
  background: #18232d;
}

@media (max-width: 767px) {
  .usdt-rch {
    min-height: 700px;
    height: auto;
  }
  .usdt-rch .hero-content {
    padding: 28px 16px 0;
  }
  .usdt-rch .crowd {
    min-height: 250px;
  }
  .usdt-rch .tbox {
    font-size: 11.5px;
    max-width: 88vw;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .usdt-rch .cbox {
    font-size: 11.5px;
    max-width: 92vw;
    overflow: hidden;
  }
}

@media (prefers-reduced-motion: reduce) {
  .usdt-rch * {
    animation: none !important;
    transition: none !important;
  }
}
`;

export interface UsdtMiningCrowdHeroProps {
  data?: UsdtSignalEvent[];
  className?: string;
}

interface Walker {
  el: HTMLDivElement;
  pe: HTMLElement;
  hp: HTMLElement;
  img: HTMLImageElement;
  t: number;
  depth: number;
  w: number;
  h: number;
  dir: number;
  speed: number;
  x: number;
  v: number;
  state: 'walk' | 'locked' | 'read';
  reached: boolean;
  ph: number;
  f: number;
  bob: number;
  px: number;
}

interface SignalSlot {
  tip: HTMLDivElement;
  box: HTMLDivElement;
  p: Walker | null;
  d?: UsdtSignalEvent;
  t0: number;
  st: number;
  ly: number;
  hx: number;
  ty: number;
}

export const UsdtMiningCrowdHero: React.FC<UsdtMiningCrowdHeroProps> = ({
  data = DEFAULT_USDT_EVENTS,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rootNode = ref.current;
    if (!rootNode) return;
    const root: HTMLElement = rootNode;

    const $ = (s: string) => root.querySelector(s) as HTMLElement | null;
    const fxEl = $('.fx') as HTMLCanvasElement | null;
    const crowdEl = $('.crowd');
    const btileEl = $('.btile');
    const cboxEl = $('.cbox');
    const clabEl = $('.cbox .lab');
    const ctxtEl = $('.cbox .txt');
    if (!fxEl || !crowdEl || !btileEl || !cboxEl || !clabEl || !ctxtEl) return;

    const ctx = fxEl.getContext('2d');
    if (!ctx) return;

    const fx: HTMLCanvasElement = fxEl;
    const crowd: HTMLElement = crowdEl;
    const btile: HTMLElement = btileEl;
    const cbox: HTMLElement = cboxEl;
    const clab: HTMLElement = clabEl;
    const ctxt: HTMLElement = ctxtEl;
    const g: CanvasRenderingContext2D = ctx;

    const frozen =
      Boolean(navigator.webdriver) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const A: typeof animate | null = frozen ? null : animate;

    let seed = frozen ? 11 : (Math.random() * 1e9) | 0;
    const rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const ease = (k: number) =>
      k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = root.clientWidth;
    let H = root.clientHeight;
    let beaconCx = W / 2;
    let beaconCy = 440;
    let crowdTop = 480;
    let crowdHeight = 280;

    const measureLayout = () => {
      W = root.clientWidth;
      H = root.clientHeight;
      fx.width = W * dpr;
      fx.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);

      const rootRect = root.getBoundingClientRect();
      const bRect = btile.getBoundingClientRect();
      const cRect = crowd.getBoundingClientRect();

      beaconCx = bRect.left - rootRect.left + bRect.width / 2;
      beaconCy = bRect.top - rootRect.top + bRect.height / 2;
      crowdTop = cRect.top - rootRect.top;
      crowdHeight = Math.max(220, cRect.height);
    };

    measureLayout();
    const ro = new ResizeObserver(measureLayout);
    ro.observe(root);
    ro.observe(btile);
    ro.observe(crowd);

    const AC = getComputedStyle(root).getPropertyValue('--ac').trim() || '0, 214, 154';
    const COL = `rgb(${AC})`;
    const al = (o: number) => `rgba(${AC},${o})`;

    const P: Walker[] = [];
    crowd.innerHTML = '';

    const fade = (p: Walker) =>
      `blur(${Math.max(0, (70 - p.t) * 0.035).toFixed(2)}px) opacity(${(0.32 + 0.34 * p.depth).toFixed(2)})`;

    function place(p: Walker, anywhere: boolean) {
      const compact = W < 640;
      p.t = 24 + rnd() * 40;
      p.depth = (p.t - 24) / 40;
      const baseScale = compact ? 118 : 165;
      const spreadScale = compact ? 1.85 : 2.55;
      p.w = baseScale + (p.t - 24) * spreadScale;
      p.h = p.w * 1.35;
      p.dir = rnd() < 0.5 ? 1 : -1;
      p.speed = (compact ? 82 : 104) / (12 + rnd() * 26);
      p.x = anywhere ? -4 + rnd() * 108 : p.dir > 0 ? -10 : 110;
      p.v = 1;
      p.state = 'walk';
      p.reached = false;
      p.ph = rnd() * 6.283;
      p.f = 1.5 + p.speed * 0.22;
      p.bob = 0;
      p.px = (p.x / 100) * W;
      p.el.className = 'pw';
      p.el.style.cssText = `top:${p.t.toFixed(2)}%;width:${p.w.toFixed(1)}px;height:${p.h.toFixed(1)}px;z-index:${p.t | 0}`;
      p.img.src = PEEPS[(rnd() * PEEPS.length) | 0];
      p.img.style.filter = fade(p);
      p.img.style.transform = `scaleX(${p.dir})`;
    }

    const walkerCount = W < 640 ? 22 : 38;
    for (let i = 0; i < walkerCount; i += 1) {
      const el = document.createElement('div');
      el.innerHTML =
        '<div class="pe"><div class="hp"><img alt="" draggable="false" decoding="async"><i class="ok"><svg viewBox="0 0 24 24"><path fill="none" stroke="#041711" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></div></div>';
      crowd.appendChild(el);
      const pe = el.firstChild as HTMLElement;
      const hp = pe.firstChild as HTMLElement;
      const img = el.querySelector('img') as HTMLImageElement;
      const p = { el, pe, hp, img } as Walker;
      place(p, true);
      P.push(p);
    }

    const head = (p: Walker): [number, number] => [
      p.px,
      crowdTop + (crowdHeight * p.t) / 100 - p.h / 2 + p.h * 0.3 + p.bob,
    ];

    const S: SignalSlot[] = [0, 1, 2].map(() => {
      const tip = document.createElement('div');
      tip.className = 'tip';
      tip.innerHTML = '<div class="cen"><div class="tbox"></div></div>';
      root.appendChild(tip);
      return {
        tip,
        box: tip.querySelector('.tbox') as HTMLDivElement,
        p: null,
        t0: 0,
        st: 0,
        ly: 0,
        hx: 0,
        ty: 0,
      };
    });

    let comp: { d: UsdtSignalEvent; t0: number; n: number } | null = null;

    const pop = (el: HTMLElement, on: boolean) => {
      if (A) {
        A(
          el,
          { scale: on ? [0, 1] : [1, 0], opacity: on ? [0, 1] : [1, 0] },
          on ? { type: 'spring', stiffness: 420, damping: 22 } : { duration: 0.2 }
        );
      } else {
        el.style.transform = `scale(${on ? 1 : 0})`;
        el.style.opacity = on ? '1' : '0';
      }
    };

    const flip = (s: SignalSlot) => {
      const d = s.d!;
      const set = () => {
        s.box.className = 'tbox reply';
        s.box.innerHTML = `<span class="tg ${d.rc}">${d.rtag}</span>“${d.reply}”`;
      };
      if (A) {
        A(s.box, { rotateX: [0, 90] }, { duration: 0.14, ease: 'easeIn' }).then(() => {
          set();
          A(s.box, { rotateX: [-90, 0] }, { type: 'spring', stiffness: 480, damping: 20 });
        });
      } else {
        set();
      }
    };

    const hop = (p: Walker) => {
      if (A) {
        A(p.hp, { y: [0, -22, 0], scale: [1, 1.06, 1] }, { duration: 0.6, ease: [0.3, 0, 0.3, 1] });
      }
    };
    const bump = (k: number) => {
      if (A) {
        A(btile, { scale: [1, k, 1] }, { duration: 0.45, ease: [0.3, 0, 0.2, 1] });
      }
    };
    const hit = (c: string) => {
      if (frozen) return;
      const e = $('.' + c);
      if (!e) return;
      e.classList.remove('hit');
      void e.offsetWidth;
      e.classList.add('hit');
    };

    let side = 1;
    let di = 0;
    let nextAt = 0.6;

    function pick() {
      const act = S.filter((s) => s.p).map((s) => s.p!.px);
      const cx = W / 2;
      const minCenterDist = W < 640 ? 60 : 120;
      const minPeerDist = W < 640 ? 210 : 380;
      const ok = (p: Walker) => {
        if (p.state !== 'walk' || p.reached || p.t < 46) return false;
        const f = p.px + ((p.dir * p.speed) / 100) * W * 2.4;
        return (
          p.px > W * 0.14 &&
          p.px < W * 0.86 &&
          f > W * 0.1 &&
          f < W * 0.9 &&
          Math.abs(p.px - cx) > minCenterDist &&
          act.every((a) => Math.abs(a - p.px) > minPeerDist)
        );
      };
      let c = P.filter(ok);
      const pref = c.filter((p) => (p.px - cx) * side > 0);
      if (pref.length) c = pref;
      if (!c.length) return null;
      side = -side;
      return c[(rnd() * c.length) | 0];
    }

    function start(now: number) {
      const s = S.find((slot) => !slot.p);
      if (!s) {
        nextAt = now + 0.2;
        return;
      }
      const p = pick();
      if (!p) {
        nextAt = now + 0.3;
        return;
      }
      s.p = p;
      s.d = data[di++ % data.length];
      s.t0 = now;
      s.st = 0;
      s.ly = 0;
      nextAt = now + 2.4;
      p.state = 'locked';
      p.el.style.zIndex = '200';
      p.img.style.filter = 'drop-shadow(0 0 10px rgba(0,214,154,0.4))';
      p.img.style.transform = `scaleX(${p.dir}) scale(1.07)`;
    }

    const coinPacket = (x: number, y: number, rot: number, sc: number) => {
      g.save();
      g.translate(x, y);
      g.rotate(rot);
      g.scale(sc, sc);
      g.globalAlpha = 1;
      g.setLineDash([]);
      g.shadowColor = al(0.65);
      g.shadowBlur = 16;
      g.fillStyle = '#080d12';
      g.strokeStyle = COL;
      g.lineWidth = 2.2;
      g.beginPath();
      g.arc(0, 0, 12.5, 0, Math.PI * 2);
      g.fill();
      g.shadowBlur = 0;
      g.stroke();
      g.fillStyle = COL;
      g.font = 'bold 13px Inter, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('₮', 0, 1);
      g.restore();
    };

    function drawReach(s: SignalSlot, a: number, now: number, hx: number, hy: number) {
      const p = s.p!;
      const P0: [number, number] = [beaconCx, beaconCy];
      const P1: [number, number] = [
        (P0[0] + hx) / 2,
        Math.min(beaconCy, hy) - (26 + Math.abs(hx - P0[0]) * 0.07),
      ];
      const B = (u: number): [number, number] => {
        const v = 1 - u;
        return [
          v * v * P0[0] + 2 * v * u * P1[0] + u * u * hx,
          v * v * P0[1] + 2 * v * u * P1[1] + u * u * hy,
        ];
      };
      const seg = (u0: number, u1: number, n: number) => {
        g.beginPath();
        for (let i = 0; i <= n; i += 1) {
          const q = B(u0 + ((u1 - u0) * i) / n);
          if (i) g.lineTo(q[0], q[1]);
          else g.moveTo(q[0], q[1]);
        }
        g.stroke();
      };

      g.strokeStyle = COL;
      g.lineCap = 'round';

      if (a < 3.75) {
        const R = p.w * 0.27;
        const k = Math.min(1, a / 0.5);
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.translate(hx, hy);
        g.rotate(now * 1.2);
        g.globalAlpha = 0.9 * k;
        g.lineWidth = 2;
        g.setLineDash([R * 0.5, R * 0.285]);
        g.beginPath();
        g.arc(0, 0, R * (2.2 - 1.2 * e), 0, 6.2832);
        g.stroke();
        g.restore();
      }

      if (a < 6.2) {
        g.save();
        g.lineWidth = 1.2;
        if (a < 3.75) {
          g.globalAlpha = 0.55;
          g.setLineDash([3, 6]);
          g.lineDashOffset = -now * 24;
          seg(0, Math.min(1, a / 0.6), 28);
        } else {
          g.globalAlpha = 0.35 * Math.min(1, (6.2 - a) / 0.4);
          seg(0, 1, 28);
        }
        g.restore();
      }

      if (a >= 2.9 && a < 3.75) {
        const u = ease((a - 2.9) / 0.85);
        g.save();
        g.shadowColor = al(0.8);
        g.shadowBlur = 14;
        for (let i = 0; i < 14; i += 1) {
          const u1 = u - (0.46 * i) / 14;
          const u0 = u - (0.46 * (i + 1)) / 14;
          if (u1 <= 0) break;
          const f = 1 - i / 14;
          g.globalAlpha = f * 0.22;
          g.lineWidth = 16 * f;
          seg(Math.max(0, u0), u1, 3);
          g.globalAlpha = f * 0.95;
          g.lineWidth = 6 * f + 1;
          seg(Math.max(0, u0), u1, 3);
        }
        g.restore();
        const q = B(u);
        const q2 = B(Math.min(1, u + 0.02));
        const dx = q2[0] - q[0];
        coinPacket(
          q[0],
          q[1],
          Math.atan2(q2[1] - q[1], Math.abs(dx) || 1e-6) * (dx >= 0 ? 1 : -1) * 0.5,
          Math.min(1, (a - 2.9) / 0.15)
        );
      }

      if (a >= 3.75 && a < 4.4) {
        const k = (a - 3.75) / 0.65;
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.globalAlpha = 1 - k;
        g.lineWidth = 2.5;
        g.beginPath();
        g.arc(hx, hy, p.w * 0.2 + e * p.w * 0.32, 0, 6.2832);
        g.stroke();
        g.lineWidth = 2;
        for (let i = 0; i < 10; i += 1) {
          const an = (i / 10) * 6.2832 + s.t0;
          const r0 = p.w * 0.3 + e * p.w * 0.22;
          const r1 = r0 + 12 * (1 - k);
          g.beginPath();
          g.moveTo(hx + Math.cos(an) * r0, hy + Math.sin(an) * r0);
          g.lineTo(hx + Math.cos(an) * r1, hy + Math.sin(an) * r1);
          g.stroke();
        }
        g.restore();
      }

      if (a >= 5.3 && a < 6) {
        const u = 1 - ease((a - 5.3) / 0.7);
        g.save();
        for (let i = 0; i < 8; i += 1) {
          const u0 = u + (0.22 * i) / 8;
          const u1 = u + (0.22 * (i + 1)) / 8;
          if (u0 >= 1) break;
          g.globalAlpha = (1 - i / 8) * 0.7;
          g.lineWidth = 3 * (1 - i / 10);
          seg(u0, Math.min(1, u1), 3);
        }
        const q = B(u);
        g.globalAlpha = 1;
        g.shadowColor = al(0.8);
        g.shadowBlur = 12;
        g.fillStyle = COL;
        g.beginPath();
        g.arc(q[0], q[1], 6, 0, 6.2832);
        g.fill();
        g.shadowBlur = 0;
        g.fillStyle = '#080d12';
        g.beginPath();
        g.arc(q[0], q[1], 2.4, 0, 6.2832);
        g.fill();
        g.restore();
      }
    }

    let mx = 0;
    let tmx = 0;
    const onMove = (e: PointerEvent) => {
      tmx = (e.clientX - root.getBoundingClientRect().left) / Math.max(1, W) - 0.5;
    };
    window.addEventListener('pointermove', onMove);

    function tick(now: number, dt: number, draw: boolean) {
      mx += (tmx - mx) * Math.min(1, dt * 4);
      for (const p of P) {
        const tv = p.state === 'walk' ? 1 : p.state === 'locked' ? 0.45 : 0;
        p.v += (tv - p.v) * Math.min(1, dt * 5);
        p.x += p.dir * p.speed * p.v * dt;
        if ((p.x > 111 || p.x < -11) && p.state === 'walk') place(p, false);
        const s = Math.sin(now * Math.PI * p.f + p.ph);
        p.bob = -Math.abs(s) * (1.5 + 2.5 * p.depth) * p.v;
        p.px = (p.x / 100) * W - mx * p.depth * W * 0.02;
        if (draw) {
          p.pe.style.transform = `translate3d(${(p.px - p.w / 2).toFixed(1)}px,${(
            -p.h / 2 +
            p.bob
          ).toFixed(1)}px,0) rotate(${(s * 0.7 * p.v).toFixed(2)}deg)`;
        }
      }

      if (now >= nextAt) start(now);
      if (draw) g!.clearRect(0, 0, W, H);

      for (const s of S) {
        if (!s.p || !s.d) continue;
        const a = now - s.t0;
        const p = s.p;
        const d = s.d;

        if (s.st < 1 && a >= 0.9) {
          s.st = 1;
          s.box.className = 'tbox';
          s.box.innerHTML = `<span class="tg ${d.tc}">${d.tag}</span>${d.signal}`;
          pop(s.box, true);
        }
        if (s.st < 2 && a >= 1.8) {
          s.st = 2;
          comp = { d, t0: now, n: -1 };
          clab.textContent = d.lab;
          ctxt.textContent = '';
          pop(cbox, true);
        }
        if (s.st < 3 && a >= 2.9) {
          s.st = 3;
          if (comp && comp.d === d) {
            pop(cbox, false);
            comp = null;
          }
          bump(1.16);
          hit('p1');
        }
        if (s.st < 4 && a >= 3.75) {
          s.st = 4;
          p.state = 'read';
          p.reached = true;
          p.img.style.filter = `drop-shadow(0 0 14px ${al(0.7)})`;
          hop(p);
        }
        if (s.st < 5 && a >= 4.45) {
          s.st = 5;
          flip(s);
          hit('p2');
        }
        if (s.st < 6 && a >= 6) {
          s.st = 6;
          bump(1.1);
          p.el.classList.add('done');
        }
        if (s.st < 7 && a >= 6.7) {
          s.st = 7;
          pop(s.box, false);
          p.state = 'walk';
          p.el.style.zIndex = String(p.t | 0);
          p.img.style.transform = `scaleX(${p.dir})`;
          p.img.style.filter = `drop-shadow(0 0 8px ${al(0.45)})`;
        }
        if (a >= 7.1) {
          s.p = null;
          continue;
        }
        if (draw) {
          const [hx, hy] = head(p);
          s.hx = hx;
          s.ty = hy - p.h * 0.21 - 14;
          let lift = 0;
          for (const o of S) {
            if (
              o !== s &&
              o.p &&
              o.t0 < s.t0 &&
              Math.abs(o.hx - hx) < 340 &&
              Math.abs(o.ty - s.ty) < 46
            ) {
              lift = -46;
            }
          }
          s.ly += (lift - s.ly) * Math.min(1, dt * 8);
          const safeX = Math.max(120, Math.min(W - 120, hx));
          s.tip.style.transform = `translate(${safeX.toFixed(1)}px,${(s.ty + s.ly).toFixed(1)}px)`;
          drawReach(s, a, now, hx, hy);
        }
      }

      if (comp) {
        const L = comp.d.line;
        const n = Math.ceil(Math.min(1, (now - comp.t0) / 0.8) * L.length);
        if (n !== comp.n) {
          comp.n = n;
          ctxt.textContent = L.slice(0, n);
        }
      }
    }

    let raf = 0;
    if (frozen) {
      let i = 0;
      for (; i < 1500; i += 1) {
        tick(i / 60, 1 / 60, false);
        if (
          i > 420 &&
          S.filter((s) => s.p).length > 1 &&
          S.some((s) => s.p && i / 60 - s.t0 > 3.32 && i / 60 - s.t0 < 3.4)
        ) {
          break;
        }
      }
      tick(i / 60, 0, true);
      $('.p1')?.classList.add('lit');
    } else {
      animate(
        root.querySelectorAll('h1 .w'),
        { opacity: [0, 1], y: [24, 0], filter: ['blur(8px)', 'blur(0px)'] },
        { duration: 0.85, ease: [0.2, 0.7, 0.2, 1], delay: stagger(0.07) }
      );
      animate(
        root.querySelectorAll('.kick, .lead, .sim-pill, .ctas'),
        { opacity: [0, 1], y: [14, 0] },
        { duration: 0.75, ease: [0.2, 0.7, 0.2, 1], delay: stagger(0.09, { startDelay: 0.2 }) }
      );
      animate(btile, { scale: [0, 1] }, { type: 'spring', stiffness: 300, damping: 16, delay: 0.5 });
      animate(crowd, { opacity: [0, 1] }, { duration: 0.85 });

      let last = performance.now();
      let now = 0;
      const loop = (ms: number) => {
        const dt = Math.min(0.25, Math.max(0, (ms - last) / 1000));
        last = ms;
        now += dt;
        tick(now, dt, true);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      S.forEach((s) => s.tip.remove());
      crowd.innerHTML = '';
    };
  }, [data]);

  return (
    <section id="top" ref={ref} className={`usdt-rch ${className}`}>
      <style>{HERO_CSS}</style>

      {/* Atmospheric Dark Fintech Background */}
      <div className="bg" aria-hidden="true">
        <i className="b1" />
        <i className="b2" />
        <i className="b3" />
        <div className="grid-overlay" />
        <div className="dome" />
      </div>

      {/* Hero Editorial Copy */}
      <div className="hero-content">
        <h1>
          <span className="ph p1">
            <span className="w">Cloud</span> <span className="w">mining</span>
          </span>{' '}
          <span className="w">that</span>{' '}
          <span className="ph p2">
            <em>
              <span className="w">credits</span> <span className="w">Super Coins.</span>
            </em>
          </span>
        </h1>
      </div>

      {/* Central USDT Mining App Logo Beacon */}
      <div className="beacon-wrap" aria-hidden="true">
        <div className="beacon">
          <div className="btile">
            <picture>
              <source srcSet="/assets/logo-256.webp" type="image/webp" />
              <img src="/assets/logo-256.png" alt="" width={52} height={52} />
            </picture>
          </div>
        </div>
        <div className="compose">
          <div className="cbox">
            <span className="lab" />
            <span className="txt" />
            <i className="caret" />
          </div>
        </div>
      </div>

      {/* Animated Crowd Stage + Canvas Beam Layer */}
      <div className="crowd" aria-hidden="true" />
      <canvas className="fx" aria-hidden="true" />
    </section>
  );
};

export default UsdtMiningCrowdHero;
