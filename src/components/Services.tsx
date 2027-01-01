import type { CSSProperties } from 'react';
import { services } from '../content';
import { useReveal } from '../hooks';
import SectionHeading from './SectionHeading';
import './Services.css';

export default function Services() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="services" id="services">
      <div className="services__inner">
        <SectionHeading strong="TiMN’s" rest=" Service System">
          A strict "<b>quality-first</b>" mandate , process that prioritizes bespoke design over AI generation.
        </SectionHeading>
        <div className="services__grid reveal" ref={ref}>
          {services.map((s) => (
            <article
              key={s.id}
              className={`card${s.id === 'web' ? ' card--featured' : ''}${s.mobileOrder ? '' : ' card--desktop-only'}`}
              style={{ '--order': s.mobileOrder } as CSSProperties}
            >
              <h3 className="card__tag">{s.name}</h3>
              <span className="card__icon" aria-hidden="true">
                {s.icon && <img src={s.icon} alt="" />}
                {s.mobileIcon && <img className="card__icon-mobile" src={s.mobileIcon} alt="" />}
              </span>
              <h4>
                About <span className="card__this">this</span> Service
              </h4>
              <p>{s.text}</p>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a href="#contact" aria-label={`Learn more about ${s.name}`}>
                Learn More
                <svg viewBox="0 0 13 8" aria-hidden="true">
                  <path d="M0 4h12M8.8.8 12 4 8.8 7.2" fill="none" stroke="currentColor" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
