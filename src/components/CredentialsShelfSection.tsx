import { useRef, useState } from 'react';
import { ArrowUpRight, Award, ExternalLink } from 'lucide-react';
import { PROFILE, SHELF_CARDS } from '../data/portfolio';

export function CredentialsShelfSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const programmaticScrollUntil = useRef<number>(0);

  const handleScroll = () => {
    if (Date.now() < programmaticScrollUntil.current) return;
    const el = trackRef.current;
    if (!el) return;
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      setActiveIndex(SHELF_CARDS.length - 1);
      return;
    }
    const cardWidth = el.firstElementChild ? (el.firstElementChild as HTMLElement).offsetWidth + 16 : 336;
    const nextIdx = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.min(SHELF_CARDS.length - 1, Math.max(0, nextIdx)));
  };

  const scrollToCard = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    programmaticScrollUntil.current = Date.now() + 500;
    const cardWidth = el.firstElementChild ? (el.firstElementChild as HTMLElement).offsetWidth + 16 : 336;
    const targetLeft =
      idx === SHELF_CARDS.length - 1
        ? el.scrollWidth - el.clientWidth
        : idx * cardWidth;
    el.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    setActiveIndex(idx);
  };

  return (
    <section
      id="credentials"
      className="ref-shelf-section"
      aria-labelledby="credentials-heading"
    >
      <div className="ref-shelf-layout">
        <aside className="ref-shelf-sidebar">
          <div className="ref-shelf-box">
            <h2 id="credentials-heading" className="ref-shelf-headline">
              Credentials that back the work.
            </h2>
            <p className="ref-shelf-sub">
              {SHELF_CARDS.length} verified records across Forage simulations, Cisco &amp; Google
              Cloud courses, campus leadership at MGM&apos;s JNEC, and B.Tech CSE studies.
            </p>
          </div>

          <div className="ref-shelf-box ref-shelf-box--plain">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ref-shop-btn"
            >
              <span>LINKEDIN PROFILE</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <a href="#contact" className="ref-shop-btn ref-shop-btn--outline">
              <span>MESSAGE ME</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </aside>

        <div
          className="ref-shelf-main"
          role="group"
          aria-roledescription="carousel"
          aria-label="Credentials and milestones"
        >
          <div ref={trackRef} className="ref-carousel-track" onScroll={handleScroll}>
            {SHELF_CARDS.map((card, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={card.id}
                  className={`ref-cred-card-wrap ${isActive ? '' : 'is-dim'}`}
                >
                  <article
                    className={`ref-cred-card ${card.isSummaryCard ? 'ref-cred-card--lit' : ''}`}
                  >
                    <div className="ref-cred-window-bar">
                      <div className="mockup-dots" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span>{card.tag}</span>
                    </div>

                    <div className="ref-cred-stage">
                      <div className="ref-cred-stage-card">
                        <Award size={20} strokeWidth={1.6} aria-hidden="true" />
                        <span className="ref-cred-stage-date">{card.date}</span>
                      </div>
                      <p className="ref-cred-focus">{card.focus}</p>
                    </div>

                    <div className="ref-cred-bottom">
                      <div className="ref-cred-title-row">
                        <h3 className="ref-cred-title">{card.title}</h3>
                      </div>
                      <p className="ref-cred-issuer">{card.issuer}</p>
                      <div className="ref-cred-meta">
                        <span>{card.footerLeft}</span>
                        <span>{card.footerRight} &#8599;</span>
                      </div>
                    </div>
                  </article>

                  {card.verifyUrl ? (
                    <a
                      href={card.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ref-pill-outline"
                      style={{ width: '100%' }}
                    >
                      Verify Certificate PDF
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ref-pill-outline"
                      style={{ width: '100%' }}
                    >
                      View on LinkedIn
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          <div className="ref-shelf-controls">
            <div className="ref-dots" role="tablist" aria-label="Credential slides">
              {SHELF_CARDS.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  aria-label={`Show ${card.title}`}
                  className={`ref-dot ${idx === activeIndex ? 'is-active' : ''}`}
                  onClick={() => scrollToCard(idx)}
                />
              ))}
            </div>

            <span className="ref-drag-hint">&rarr; SCROLL OR CLICK TO EXPLORE</span>

            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                color: 'var(--text-gray-400)',
              }}
            >
              {activeIndex + 1} / {SHELF_CARDS.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
