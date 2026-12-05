import { STACK_MARQUEE_ROWS } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="ref-about" aria-labelledby="about-intro-heading">
      <div className="ref-about-container">
        <div>
          <span className="ref-eyebrow">ABOUT ME</span>
          <h2 id="about-intro-heading" className="ref-intro-title metallic-text">
            Intro
          </h2>
        </div>

        <div className="ref-bio-card">
          <p className="ref-bio-text">
            Hey, I&apos;m <span className="ref-bio-name">Mohammad Mujtaba Yasin</span>. A B.Tech
            Computer Science Engineering student at{' '}
            <strong>M.G.M&apos;s Jawaharlal Nehru College of Engineering (JNEC)</strong> in
            Aurangabad, building practical applications across{' '}
            <strong>Python, React, TypeScript, Next.js, Firebase</strong> and{' '}
            <strong>MediaPipe</strong>. From a <strong>Retrieval-Augmented Generation (RAG)</strong>{' '}
            document platform and browser-native Computer Vision tools to an embodied-carbon{' '}
            <strong>Material Passport</strong> pipeline for the{' '}
            <strong>AMP-GEN AI/ML project at IIT Roorkee</strong> — I focus on software that solves
            concrete problems cleanly.
          </p>
        </div>
      </div>

      <div className="ref-stack-band">
        <div className="ref-stack-header">
          <span className="ref-eyebrow" style={{ marginBottom: 0 }}>
            THE STACK
          </span>
          <div className="ref-stack-line" aria-hidden="true" />
        </div>

        <div className="marquee-rows">
          {STACK_MARQUEE_ROWS.map((row, rowIdx) => (
            <div
              key={rowIdx}
              className={`marquee-row ${row.reverse ? 'marquee-row--reverse' : ''}`}
              style={{ ['--marquee-duration' as string]: row.duration }}
            >
              <div className="marquee-track">
                {[0, 1].map((dup) => (
                  <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
                    {row.items.map((tech) => (
                      <span key={`${dup}-${tech}`} className="stack-pill">
                        <span className="stack-pill-dot" aria-hidden="true" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
