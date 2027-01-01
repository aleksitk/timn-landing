import { useState } from 'react';
import { faqs } from '../content';
import { useReveal } from '../hooks';
import badge from '../assets/badge.svg';
import './Faq.css';

export default function Faq() {
  const [open, setOpen] = useState(0);
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="faq" id="about">
      <div className="faq__inner reveal" ref={ref}>
        <img className="faq__badge" src={badge} alt="Dribbble Select badge" />
        <h2>
          FAQ<span>s</span>
        </h2>
        <p className="faq__lead">Let’s take a look at things you have on your mind.</p>
        <div className="faq__list">
          {faqs.map((f, i) => (
            <div key={f.q} className={`faq__item${open === i ? ' is-open' : ''}`}>
              <h3>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  aria-expanded={open === i}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  {f.q}
                  <i aria-hidden="true" />
                </button>
              </h3>
              <div className="faq__answer" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
