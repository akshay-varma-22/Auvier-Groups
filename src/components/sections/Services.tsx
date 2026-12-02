import { services, type ServiceId } from "../../content";
import { Arrow, Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";
import { SplitText } from "../ui/SplitText";

/** Ticks the matching option in the brief form (Contact listens for this). */
export const NEED_EVENT = "auvier:need";
const preselect = (need: string) => window.dispatchEvent(new CustomEvent(NEED_EVENT, { detail: need }));

/* Small static illustrations, sized in em against the card's width. */
function Art({ id }: { id: ServiceId }) {
  switch (id) {
    case "web":
      return (
        <div className="pa pa--web" aria-hidden="true">
          <span className="pa-dev pa-dev--desk">
            <span className="pa-dev__bar">
              <i />
              <i />
              <i />
            </span>
            <span className="pa-site">
              <span className="pa-site__copy">
                <i className="pa-ln pa-ln--h" />
                <i className="pa-ln pa-ln--h2" />
                <i className="pa-ln" />
                <i className="pa-ln pa-ln--s" />
                <i className="pa-btn" />
              </span>
              <span className="pa-site__img" />
              <span className="pa-site__cards">
                <i />
                <i />
                <i />
              </span>
            </span>
          </span>
          <span className="pa-dev pa-dev--tab">
            <span className="pa-site pa-site--stack">
              <span className="pa-site__img" />
              <i className="pa-ln pa-ln--h" />
              <i className="pa-ln" />
              <i className="pa-btn" />
            </span>
          </span>
          <span className="pa-dev pa-dev--phone">
            <span className="pa-site pa-site--stack">
              <span className="pa-site__img" />
              <i className="pa-ln pa-ln--h" />
              <i className="pa-ln pa-ln--s" />
              <i className="pa-btn" />
            </span>
          </span>
        </div>
      );
    case "app":
      return (
        <div className="pa pa--app" aria-hidden="true">
          <span className="pa-ph pa-ph--l">
            <span className="pa-ph__map">
              <i />
              <i />
            </span>
            <i className="pa-ln pa-ln--h" />
            <i className="pa-ln pa-ln--s" />
          </span>
          <span className="pa-ph pa-ph--r">
            <span className="pa-ph__ring" />
            <i className="pa-ln pa-ln--h" />
            <i className="pa-ln" />
            <i className="pa-ln pa-ln--s" />
          </span>
          <span className="pa-ph pa-ph--c">
            <span className="pa-ph__notch" />
            <span className="pa-ph__card">
              <i className="pa-ln pa-ln--h" />
              <i className="pa-ln pa-ln--s" />
            </span>
            <span className="pa-ph__row">
              <i />
              <span>
                <i className="pa-ln" />
                <i className="pa-ln pa-ln--s" />
              </span>
            </span>
            <span className="pa-ph__row">
              <i />
              <span>
                <i className="pa-ln" />
                <i className="pa-ln pa-ln--s" />
              </span>
            </span>
            <span className="pa-ph__tabs">
              <i className="is-on" />
              <i />
              <i />
            </span>
          </span>
          <span className="pa-push">
            <i />
            Order confirmed
          </span>
        </div>
      );
    case "software":
      return (
        <div className="pa pa--flow" aria-hidden="true">
          <span className="pa-node pa-node--wa">
            <i>WA</i>
            <b>WhatsApp</b>
            <small>New enquiry</small>
          </span>
          <span className="pa-link" />
          <span className="pa-node pa-node--bot">
            <i>
              <svg viewBox="0 0 24 24">
                <path
                  d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="12" r="3.2" fill="currentColor" />
              </svg>
            </i>
            <b>Automation</b>
            <small>Replies &amp; books</small>
          </span>
          <span className="pa-link" />
          <span className="pa-node pa-node--crm">
            <i>CRM</i>
            <b>CRM</b>
            <small>Lead added</small>
          </span>
          <span className="pa-link" />
          <span className="pa-node pa-node--bill">
            <i>₹</i>
            <b>Billing</b>
            <small>Invoice sent</small>
          </span>
          <span className="pa-flow__tools">
            <span>Google Sheets</span>
            <span>Payments</span>
            <span>Email</span>
            <span>AI assistant</span>
          </span>
        </div>
      );
    case "trading":
      return (
        <div className="pa pa--trade" aria-hidden="true">
          <span className="pa-trade__label">Sample data</span>
          <svg className="pa-trade__curve" viewBox="0 0 400 120" preserveAspectRatio="none">
            <defs>
              <linearGradient id="pa-trade-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="oklch(0.82 0.19 150)" stopOpacity="0.32" />
                <stop offset="1" stopColor="oklch(0.82 0.19 150)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 96 L25 90 L50 93 L75 80 L100 84 L125 70 L150 74 L175 61 L200 66 L225 58 L250 64 L275 47 L300 51 L325 38 L350 42 L375 30 L400 26 L400 120 L0 120 Z"
              fill="url(#pa-trade-fill)"
            />
            <path
              d="M0 96 L25 90 L50 93 L75 80 L100 84 L125 70 L150 74 L175 61 L200 66 L225 58 L250 64 L275 47 L300 51 L325 38 L350 42 L375 30 L400 26"
              fill="none"
              stroke="oklch(0.82 0.19 150)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span className="pa-trade__steps">
            <span className="is-done">
              <i>✓</i>Backtest
            </span>
            <span className="pa-trade__arrow" />
            <span className="is-done">
              <i>✓</i>Paper trade
            </span>
            <span className="pa-trade__arrow" />
            <span className="is-next">
              <i>→</i>Live, on your approval
            </span>
          </span>
        </div>
      );
  }
}

export function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <div className="services__head">
          <Eyebrow index="02">Services</Eyebrow>
          <SplitText as="h2" id="services-title" className="services__title" text="Four ways we build *for your business.*" />
          <p className="services__intro">
            Start with one, or connect them all: a website that wins the customer, an app that keeps them, software that
            runs the busywork, and trading tools built to your rules. One team, one plan, one point of contact.
          </p>
        </div>

        <ul className="pillars">
          {services.map((s, i) => (
            <li key={s.id} className={`pillar pillar--${s.id}`}>
              <div className="pillar__art">
                <Art id={s.id} />
              </div>
              <div className="pillar__body">
                <div className="pillar__top">
                  <span className="pillar__num">0{i + 1}</span>
                  <h3 className="pillar__title">{s.title}</h3>
                </div>
                <p className="pillar__line">{s.line}</p>
                <p className="pillar__text">{s.body}</p>
                <ul className="pillar__items" aria-label={`${s.title}: what we build`}>
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <div className="pillar__stack">
                  <span className="pillar__k">Built with</span>
                  {s.stack.map((t) => (
                    <span key={t} className="pillar__tech">
                      {t}
                    </span>
                  ))}
                </div>
                {s.note && <p className="pillar__note">{s.note}</p>}
                <div className="pillar__actions">
                  <Button href="#contact" variant="ghost" size="sm" onClick={() => preselect(s.need)}>
                    {s.cta}
                  </Button>
                  {s.id === "web" && (
                    <a href="#work" className="pillar__link">
                      See our live client sites <Arrow direction="down" />
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
