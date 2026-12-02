import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import type { ServiceId } from "../../content";
import { EASE_IN_OUT, EASE_OUT } from "../../lib/intro";
import { REDUCED_MOTION, useMedia } from "../../lib/useMedia";

/* A miniature window that previews each of the four things we build: a live
   website, a mobile app, a WhatsApp-to-CRM automation and a trading terminal.
   Everything is sized in em against a container-query font size, so it scales
   perfectly at any width. Each scene plays a short one-shot intro (transform
   and opacity only) and then holds still. */

export const SERVICE_ORDER: ServiceId[] = ["web", "app", "software", "trading"];

type Chrome = {
  url: string;
  status: string;
  tone: "live" | "demo";
  secure: boolean;
};

const CHROME: Record<ServiceId, Chrome> = {
  web: { url: "yourbrand.com", status: "Live", tone: "live", secure: true },
  app: {
    url: "yourbrand app · iOS & Android",
    status: "Store-ready",
    tone: "live",
    secure: false,
  },
  software: {
    url: "crm.yourbrand.com",
    status: "Automated",
    tone: "live",
    secure: true,
  },
  trading: {
    url: "terminal · paper mode",
    status: "Demo data",
    tone: "demo",
    secure: false,
  },
};

export function ServicePreview({ service }: { service: ServiceId }) {
  const chrome = CHROME[service];
  return (
    <div className="bp">
      <div className="bp__bar">
        <span className="bp__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="bp__url">
          {chrome.secure ? (
            <svg viewBox="0 0 16 16" className="bp__lock" aria-hidden="true">
              <rect x="3" y="7" width="10" height="7" rx="1.6" fill="currentColor" />
              <path d="M5.2 7V5.2a2.8 2.8 0 0 1 5.6 0V7" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          ) : (
            <span className={chrome.tone === "live" ? "bp__pending is-live" : "bp__pending"} aria-hidden="true" />
          )}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={service}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
            >
              {chrome.url}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className={`bp__status is-${chrome.tone}`}>{chrome.status}</span>
      </div>

      <div className="bp__screen">
        <AnimatePresence initial={false}>
          <motion.div
            key={service}
            className="bp__stage"
            initial={{ clipPath: "inset(0% 100% 0% 0%)", zIndex: 2 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", zIndex: 2 }}
            exit={{
              zIndex: 1,
              opacity: 0,
              transition: { delay: 0.7, duration: 0.2 },
            }}
            transition={{ duration: 0.85, ease: EASE_IN_OUT }}
          >
            {service === "web" && <WebScene />}
            {service === "app" && <AppScene />}
            {service === "software" && <SoftwareScene />}
            {service === "trading" && <TradingScene />}
          </motion.div>
        </AnimatePresence>
        <motion.span
          key={`scan-${service}`}
          className="bp__scan"
          aria-hidden="true"
          initial={{ left: "0%", opacity: 1 }}
          animate={{ left: "100%", opacity: [1, 1, 0] }}
          transition={{ duration: 0.85, ease: EASE_IN_OUT }}
        />
      </div>
    </div>
  );
}

/** Steps through a scene's beats (seconds after it mounts). Reduced motion shows the end state at once. */
function useBeats(times: readonly number[]) {
  const reduced = useMedia(REDUCED_MOTION);
  const [beat, setBeat] = useState(reduced ? times.length : 0);
  useEffect(() => {
    if (reduced) {
      setBeat(times.length);
      return;
    }
    const ids = times.map((t, i) => window.setTimeout(() => setBeat(i + 1), t * 1000));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [reduced, times]);
  return beat;
}

const pop = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.5, ease: EASE_OUT },
});

/* --- Websites: a launched site ---------------------------------------------- */

const WEB_BEATS = [1.5] as const;

function WebScene() {
  const live = useBeats(WEB_BEATS) >= 1;

  return (
    <div className="live">
      <div className="live__nav">
        <span className="live__brand">
          <i />
          yourbrand
        </span>
        <span className="live__links">
          <span>Product</span>
          <span>Pricing</span>
          <span>About</span>
        </span>
        <span className="live__pill">Sign in</span>
      </div>
      <div className="live__hero">
        <div className="live__copy">
          <span className="live__kicker">New · Spring collection</span>
          <span className="live__title">
            Grow <em>faster.</em>
          </span>
          <span className="live__text">A website your customers actually enjoy using — and come back to.</span>
          <span className="live__cta">Get started →</span>
        </div>
        <div className="live__art" aria-hidden="true">
          <span className="live__orb" />
          <span className="live__ring" />
          <span className="live__ring live__ring--2" />
        </div>
      </div>
      <div className="live__logos" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <motion.div className={live ? "live__toast is-live" : "live__toast"} {...pop(0.5)}>
        <span className="live__toast-dot" />
        <span className="live__toast-text">{live ? "Deployed · live worldwide" : "Building production…"}</span>
        <span className="live__toast-bar">
          <motion.i
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </div>
  );
}

/* --- Apps: an ordering app on two phones ------------------------------------ */

const APP_BEATS = [0.9, 2.1, 2.8] as const;

function StatusBar() {
  return (
    <span className="mp__status">
      <span>9:41</span>
      <span className="mp__notch" />
      <span className="mp__icons">
        <i />
        <i />
        <i />
      </span>
    </span>
  );
}

function AppScene() {
  const beat = useBeats(APP_BEATS);

  return (
    <div className="appx">
      <motion.div
        className="mp mp--light appx__back"
        initial={{ opacity: 0, y: "8%", rotate: 10 }}
        animate={{ opacity: 1, y: "0%", rotate: 6 }}
        transition={{ delay: 0.3, duration: 0.9, ease: EASE_OUT }}
      >
        <StatusBar />
        <div className="mp__body">
          <span className="co__title">Checkout</span>
          <span className="co__row">
            <span>Cold brew × 2</span>
            <span>₹480</span>
          </span>
          <span className="co__row">
            <span>Croissant</span>
            <span>₹180</span>
          </span>
          <span className="co__row co__row--total">
            <span>Total</span>
            <span>₹660</span>
          </span>
          <span className="co__k">Pay with</span>
          <span className="co__methods">
            <span className="is-on">UPI</span>
            <span>Card</span>
          </span>
          <span className={beat >= 2 ? "co__btn is-paid" : "co__btn"}>{beat >= 2 ? "Paid ✓" : "Pay ₹660"}</span>
        </div>
      </motion.div>

      <motion.div
        className="mp appx__front"
        initial={{ opacity: 0, y: "10%", rotate: -9 }}
        animate={{ opacity: 1, y: "0%", rotate: -4 }}
        transition={{ delay: 0.1, duration: 0.9, ease: EASE_OUT }}
      >
        <StatusBar />
        <div className="mp__body">
          <span className="ah__head">
            <span>
              <small>Good morning,</small>
              <b>Aarav</b>
            </span>
            <i className="ah__avatar" />
          </span>
          <span className="ah__order">
            <span className="ah__k">Order #2481</span>
            <b>{beat >= 2 ? "On the way" : "Preparing"}</b>
            <span className="ah__track">
              <i className={beat >= 1 ? "is-on" : undefined} />
            </span>
            <span className="ah__k">Arriving 6:30 pm</span>
          </span>
          <span className="ah__label">Popular</span>
          <span className="ah__tiles">
            <span className="ah__tile">
              <i />
              <b>Cold brew</b>
              <small>₹240</small>
            </span>
            <span className="ah__tile ah__tile--2">
              <i />
              <b>Croissant</b>
              <small>₹180</small>
            </span>
          </span>
        </div>
        <span className="mp__tabs" aria-hidden="true">
          <i className="is-on" />
          <i />
          <i />
          <i />
        </span>
        <AnimatePresence>
          {beat >= 3 && (
            <motion.span
              className="appx__push"
              initial={{ opacity: 0, y: "-130%" }}
              animate={{ opacity: 1, y: "0%" }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              <i className="appx__push-icon" />
              <span>
                <b>yourbrand</b> <small>now</small>
                <br />
                Payment received — your order is on its way.
              </span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.span className="appx__release" {...pop(0.7)}>
        <span className="appx__release-k">Release 1.0</span>
        <span className="appx__release-row">
          App Store <b>✓ Ready</b>
        </span>
        <span className="appx__release-row">
          Play Store <b>✓ Ready</b>
        </span>
      </motion.span>

      <motion.div className="appx__chips" {...pop(0.6)}>
        <span>iOS</span>
        <span>Android</span>
        <span className="is-accent">One codebase</span>
      </motion.div>
    </div>
  );
}

/* --- Custom software: a WhatsApp booking that lands in the CRM --------------- */

const SOFT_BEATS = [0.5, 1.1, 1.9, 2.9, 3.4, 4.2, 5] as const;

function Bubble({ side, children }: { side: "in" | "out"; children: ReactNode }) {
  return (
    <motion.span
      className={`msg msg--${side}`}
      initial={{ opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      {children}
    </motion.span>
  );
}

function Typing() {
  return (
    <span className="msg msg--out msg--typing" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

function Lead({ name, src, meta }: { name: string; src: string; meta: string }) {
  return (
    <span className="lead">
      <b>{name}</b>
      <span className="lead__meta">
        <span className={`lead__src lead__src--${src.toLowerCase()}`}>{src}</span>
        {meta}
      </span>
    </span>
  );
}

function SoftwareScene() {
  const beat = useBeats(SOFT_BEATS);

  return (
    <div className="auto">
      <div className="chat">
        <span className="chat__head">
          <i className="chat__avatar" />
          <span className="chat__who">
            <b>
              yourbrand <i className="chat__tick">✓</i>
            </b>
            <small>Automated assistant · online</small>
          </span>
        </span>
        <span className="chat__body">
          {beat >= 1 && <Bubble side="in">Hi! Is Saturday 11 am free for a consultation?</Bubble>}
          {beat === 2 && <Typing />}
          {beat >= 3 && (
            <Bubble side="out">
              Yes — Saturday 11:00 is open. Shall I book it for you?
              <span className="msg__quick">
                <span className={beat >= 4 ? "is-picked" : undefined}>Book it</span>
                <span>Another time</span>
              </span>
            </Bubble>
          )}
          {beat >= 4 && <Bubble side="in">Book it</Bubble>}
          {beat === 5 && <Typing />}
          {beat >= 6 && <Bubble side="out">Booked ✓ See you Saturday at 11:00 — we'll remind you on Friday.</Bubble>}
        </span>
        <span className="chat__input">
          <span>Message</span>
          <i />
        </span>
      </div>

      <motion.div className="crm" {...pop(0.25)}>
        <span className="crm__head">
          <b>Leads</b>
          <span>This week</span>
          <span className="crm__count">{beat >= 7 ? 13 : 12}</span>
        </span>
        <span className="crm__cols">
          <span className="crm__col">
            <span className="crm__col-h">
              New <i>2</i>
            </span>
            <Lead name="Riya S." src="Website" meta="Quote" />
            <Lead name="Arjun T." src="Instagram" meta="Call back" />
          </span>
          <span className="crm__col">
            <span className="crm__col-h">
              Booked <i>{beat >= 7 ? 2 : 1}</i>
            </span>
            <Lead name="Neha P." src="Website" meta="Thu 4 pm" />
            {beat >= 7 && (
              <motion.span
                className="lead lead--new"
                initial={{ opacity: 0, x: "-40%", scale: 0.9 }}
                animate={{ opacity: 1, x: "0%", scale: 1 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
              >
                <b>Aarav M.</b>
                <span className="lead__meta">
                  <span className="lead__src lead__src--whatsapp">WhatsApp</span>
                  Sat 11:00
                </span>
              </motion.span>
            )}
          </span>
          <span className="crm__col">
            <span className="crm__col-h">
              Won <i>1</i>
            </span>
            <Lead name="Kabir M." src="Referral" meta="₹45k" />
          </span>
        </span>
        <span className={beat >= 7 ? "crm__rule is-fired" : "crm__rule"}>
          <span className="crm__rule-k">Automation</span>
          <span className="crm__rule-v">WhatsApp booking → new lead · reminder 24 h before</span>
          <i className="crm__toggle" />
        </span>
      </motion.div>
    </div>
  );
}

/* --- Trading: a strategy terminal on demo data ------------------------------ */

type Candle = { o: number; c: number; h: number; l: number };

/** A deterministic demo series: gentle waves plus noise, so the chart looks alive but never changes. */
function demoCandles(n: number): Candle[] {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const out: Candle[] = [];
  let price = 212;
  for (let i = 0; i < n; i++) {
    const o = price;
    const c = o + Math.sin(i / 3.4) * 1.5 + (rnd() - 0.45) * 2.2;
    out.push({
      o,
      c,
      h: Math.max(o, c) + rnd() * 1.1,
      l: Math.min(o, c) - rnd() * 1.1,
    });
    price = c;
  }
  return out;
}

const CANDLES = demoCandles(32);
const HI = Math.max(...CANDLES.map((k) => k.h)) + 0.8;
const LO = Math.min(...CANDLES.map((k) => k.l)) - 0.8;
const CW = 300 / CANDLES.length;
const yOf = (p: number) => ((HI - p) / (HI - LO)) * 100;
const MA = CANDLES.map((_, i) => {
  const from = Math.max(0, i - 4);
  const win = CANDLES.slice(from, i + 1);
  return win.reduce((s, k) => s + k.c, 0) / win.length;
});
const MA_PATH = MA.map((p, i) => `${i ? "L" : "M"}${(i + 0.5) * CW} ${yOf(p)}`).join(" ");
// entries at the lowest low of the first half, exits at the highest high after it
const lowest = (from: number, to: number) =>
  CANDLES.slice(from, to).reduce((best, k, j) => (k.l < CANDLES[best].l ? from + j : best), from);
const highest = (from: number, to: number) =>
  CANDLES.slice(from, to).reduce((best, k, j) => (k.h > CANDLES[best].h ? from + j : best), from);
const BUY = lowest(3, 16);
const SELL = highest(BUY + 3, CANDLES.length - 2);
const LAST = CANDLES[CANDLES.length - 1].c;
const fmt = (p: number) => p.toFixed(2);

const TRADE_BEATS = [1.9, 2.7, 3.5] as const;

function TradingScene() {
  const beat = useBeats(TRADE_BEATS);
  const markers = [
    { i: BUY, side: "buy", y: yOf(CANDLES[BUY].l) },
    { i: SELL, side: "sell", y: yOf(CANDLES[SELL].h) },
  ];

  return (
    <div className="trade">
      <span className="trade__head">
        <span className="trade__sym">
          <b>DEMO</b> · 15m
        </span>
        <span className="trade__px">
          ₹{fmt(LAST)} <small>+0.82%</small>
        </span>
        <span className="trade__mode">Paper</span>
      </span>

      <span className="trade__chart">
        <span className="trade__grid" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="trade__plot">
          <svg viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
            {CANDLES.map((k, i) => {
              const up = k.c >= k.o;
              const x = i * CW;
              const top = yOf(Math.max(k.o, k.c));
              const body = Math.max(0.6, yOf(Math.min(k.o, k.c)) - top);
              return (
                <g key={i} className={up ? "cdl is-up" : "cdl"} style={{ animationDelay: `${0.25 + i * 0.035}s` }}>
                  <line x1={x + CW / 2} x2={x + CW / 2} y1={yOf(k.h)} y2={yOf(k.l)} vectorEffect="non-scaling-stroke" />
                  <rect x={x + CW * 0.2} width={CW * 0.6} y={top} height={body} />
                </g>
              );
            })}
            <path className="trade__ma" d={MA_PATH} vectorEffect="non-scaling-stroke" />
          </svg>
          {markers.map((m) => (
            <span
              key={m.side}
              className={`trade__mark trade__mark--${m.side}`}
              style={{
                left: `${((m.i + 0.5) / CANDLES.length) * 100}%`,
                top: `${m.y}%`,
              }}
            >
              {m.side === "buy" ? "Buy" : "Sell"}
            </span>
          ))}
          <span className="trade__last" style={{ top: `${yOf(LAST)}%` }}>
            {fmt(LAST)}
          </span>
        </span>
      </span>

      <span className="trade__side">
        <span className="trade__card">
          <span className="trade__k">Strategy</span>
          <b>Mean-revert v2</b>
          <span className="trade__run">
            <i /> Running
          </span>
        </span>
        <span className="trade__rules">
          <span>
            Risk / trade <b>1%</b>
          </span>
          <span>
            Stop-loss <b>0.8%</b>
          </span>
          <span>
            Daily loss cap <b>₹5,000</b>
          </span>
        </span>
        <span className="trade__log">
          <span className="trade__k">Orders · paper</span>
          {beat >= 1 && (
            <motion.span className="ord ord--buy" {...pop(0)}>
              <i>Buy</i> 25 @ {fmt(CANDLES[BUY].c)}
            </motion.span>
          )}
          {beat >= 2 && (
            <motion.span className="ord ord--sell" {...pop(0)}>
              <i>Sell</i> 25 @ {fmt(CANDLES[SELL].c)}
            </motion.span>
          )}
          {beat >= 3 && (
            <motion.span className="ord ord--alert" {...pop(0)}>
              <i>Alert</i> sent to your phone
            </motion.span>
          )}
        </span>
      </span>

      <span className="trade__foot">
        <span>
          Signals today <b>3</b>
        </span>
        <span>
          Open positions <b>1</b>
        </span>
        <span>
          Latency <b>38 ms</b>
        </span>
        <span>
          Mode <b>Paper</b>
        </span>
      </span>
    </div>
  );
}
