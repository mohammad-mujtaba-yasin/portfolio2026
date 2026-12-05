import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { CAPABILITY_ROWS } from '../data/portfolio';

export function CapabilitiesSection() {
  const [openIndex, setOpenIndex] = useState<string>('');

  const toggleRow = (index: string) => {
    setOpenIndex((prev) => (prev === index ? '' : index));
  };

  return (
    <section id="service" className="ref-service" aria-labelledby="service-heading">
      <div className="ref-service-heading-wrap">
        <h2 id="service-heading" className="ref-service-heading metallic-text">
          WHAT I
          <br />
          CAN DO
        </h2>
      </div>

      <div className="service-list">
        {CAPABILITY_ROWS.map((row) => {
          const isOpen = openIndex === row.index;
          return (
            <div key={row.index} className={`service-row ${isOpen ? 'is-open' : ''}`}>
              <button
                type="button"
                className="service-row-trigger"
                aria-expanded={isOpen}
                onClick={() => toggleRow(row.index)}
              >
                <div className="service-row-left">
                  <span className="service-index">{row.index}</span>
                  <span className="service-title">{row.title}</span>
                </div>

                <span className="service-arrow" aria-hidden="true">
                  <ArrowDownRight size={22} strokeWidth={1.5} />
                </span>
              </button>

              <div className="service-panel">
                <div className="service-panel-inner">
                  <div className="service-panel-body">
                    <ul className="service-bullets">
                      {row.bullets.map((bullet) => (
                        <li key={bullet}>
                          <span className="service-square" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div>
                      <p className="service-desc">{row.description}</p>
                      {row.showProjectsCta && (
                        <a href="#project" className="corner-btn">
                          <span>VIEW PROJECTS</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
