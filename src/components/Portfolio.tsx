import { useState } from 'react';
import type { CSSProperties } from 'react';
import { works } from '../content';
import { useMediaQuery, useReveal } from '../hooks';
import arrowNext from '../assets/icons/arrow-next.svg';
import arrowPrev from '../assets/icons/arrow-prev.svg';
import SectionHeading from './SectionHeading';
import './Portfolio.css';

export default function Portfolio() {
  const compact = useMediaQuery('(max-width: 1199px)');
  // The mobile frame opens on the e-commerce project, the desktop one on Vittaverse.
  const slides = compact ? [...works].reverse() : works;
  const [index, setIndex] = useState(0);
  const ref = useReveal<HTMLDivElement>();
  const work = slides[index];
  const go = (step: number) => setIndex((index + step + slides.length) % slides.length);

  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio__inner reveal" ref={ref}>
        <SectionHeading strong="Explore" rest=" Our Portfolio">
          Demonstrated market validation across diverse industry sectors.
        </SectionHeading>

        <div className="portfolio__text" key={`text-${work.title}`} aria-live="polite">
          <p className="portfolio__tag" style={{ color: work.tagColor }}>
            {work.tag}
          </p>
          <h3>
            {work.title} <span>{work.subtitle}</span>
          </h3>
          <p className="portfolio__desc">{work.text}</p>
        </div>

        <a className="portfolio__cta" href="#contact">
          Request A Project
        </a>

        <div className="portfolio__controls">
          <button type="button" className="portfolio__prev" onClick={() => go(-1)}>
            Prev <img src={arrowPrev} alt="" />
          </button>
          <button type="button" className="portfolio__next" onClick={() => go(1)}>
            <img src={arrowNext} alt="" /> Next
          </button>
        </div>

        <div className="portfolio__frame">
          <img key={work.image} src={work.image} alt={work.alt} />
        </div>

        <div
          className="portfolio__progress"
          style={{ '--t': slides.length > 1 ? index / (slides.length - 1) : 0 } as CSSProperties}
        >
          <span>{String(index + 1).padStart(2, '0')}</span>
          <i />
        </div>
      </div>
    </section>
  );
}
