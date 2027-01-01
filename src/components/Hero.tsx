import type { CSSProperties } from 'react';
import { stats } from '../content';
import map from '../assets/world-map.svg';
import star from '../assets/hero-star.svg';
import './Hero.css';

// Tip of each pin, as a percentage of the 624 × 282 map.
const pins = [
  { x: 20.4, y: 26.6, color: '#e0201d' },
  { x: 78, y: 23.8, color: '#ffbf37' },
  { x: 58.2, y: 68.1, color: '#61e57b' },
  { x: 95.7, y: 86.2, color: '#8417ff' },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__inner">
        <h1 className="hero__title">
          A Full-Cycle Digital Agency <em>&amp; Scalable Product Development Platform</em>
        </h1>
        <p className="hero__lead">Since 2024, TiMN delivers comprehensive digital product creation</p>

        <div className="hero__visual" aria-hidden="true">
          <img className="hero__map" src={map} alt="" />
          <img className="hero__star" src={star} alt="" />
          <span className="hero__glow" />
          <span className="hero__core" />
          {pins.map((p, i) => (
            <svg
              key={p.color}
              className="hero__pin"
              style={{ left: `${p.x}%`, top: `${p.y}%`, '--delay': `${i * 0.4}s` } as CSSProperties}
              viewBox="519 425 12 20"
            >
              <path
                fill="#fff"
                d="M524.97 425C521.65 425.03 519 427.81 519 431.19C519.03 434.61 525.09 445 525.09 445C525.09 445 531.03 434.52 531 431.1C531 427.72 528.29 425 524.97 425ZM525.03 433.94C523.44 433.94 522.15 432.64 522.15 431.01C522.15 429.38 523.41 428.05 525 428.05C526.59 428.05 527.88 429.35 527.88 430.98C527.88 432.61 526.62 433.94 525.03 433.94Z"
              />
              <path
                fill={p.color}
                d="M522.31 439.63C523.75 442.54 525.13 445 525.13 445C525.13 445 529.38 437.29 530.59 432.92C529.26 436.53 525.13 439.69 522.31 439.63Z"
              />
            </svg>
          ))}
        </div>

        <a className="hero__cta" href="#portfolio">
          Explore the Portfolio
        </a>

        <ul className="hero__stats">
          {stats.map((s) => (
            <li key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>

        <p className="hero__note">
          <strong>TiMN -</strong> <i>(Time Information Management Network)</i>
          <br />- A Premium full service - Digital Agency 2027 All Rights Reserved
        </p>
      </div>
    </section>
  );
}
