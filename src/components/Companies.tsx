import type { CSSProperties } from 'react';
import { useReveal } from '../hooks';
import SectionHeading from './SectionHeading';
import './Companies.css';

const files = import.meta.glob<string>('../assets/logos/*', { eager: true, query: '?url', import: 'default' });
const src = (name: string) => files[`../assets/logos/${name}`];

type Part = { file: string; w: number; h: number; dy?: number };
type Logo = { name: string; gap?: number; parts: Part[] };

const one = (name: string, file: string, w: number, h: number, dy = 0): Logo => ({ name, parts: [{ file, w, h, dy }] });

const rows: Logo[][] = [
  [
    { name: 'Nespola', gap: 15.5, parts: [{ file: 'nespola.png', w: 42.5, h: 42.5 }, { file: 'nespola-type.svg', w: 84, h: 13 }] },
    one('Hyundai', 'hyundai.svg', 168, 33),
    one('Vittaverse', 'vittaverse.svg', 150, 36, -7),
    one('Aromateque', 'aromateque.svg', 53, 45),
    one('Benefits', 'benefits.svg', 72, 44),
    one('Mobu', 'mobu.svg', 161, 33),
  ],
  [
    { name: 'Fahrly Go', gap: 17, parts: [{ file: 'fahrly.png', w: 45, h: 46 }, { file: 'fahrly-type.svg', w: 90, h: 20, dy: 2 }] },
    one('Koncepted', 'koncepted.svg', 252, 34),
    one('Upgaming', 'upgaming.svg', 152, 40),
    one('Palitra News', 'palitra.png', 77, 35),
    one('Joma', 'joma.png', 106, 30),
    one('Materiel', 'materiel.svg', 147, 20),
  ],
];

const unit = (n: number) => `calc(${n} * var(--k))`;

function LogoSet({ logos, clone = false }: { logos: Logo[]; clone?: boolean }) {
  return (
    <ul className={clone ? 'is-clone' : undefined} aria-hidden={clone || undefined}>
      {logos.map((l) => (
        <li key={l.name} style={{ gap: unit(l.gap ?? 0) }}>
          {l.parts.map((p, i) => (
            <img
              key={p.file}
              src={src(p.file)}
              alt={i === 0 && !clone ? l.name : ''}
              style={{ width: unit(p.w), height: unit(p.h), top: unit(p.dy ?? 0) } as CSSProperties}
            />
          ))}
        </li>
      ))}
    </ul>
  );
}

export default function Companies() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="companies">
      <SectionHeading strong="The Trusted" rest=" companies">
        Clients demand rigorous <b>360-degree tracking,</b> revenue attribution, and <b>ROI</b> optimization
      </SectionHeading>
      <div className="companies__rows reveal" ref={ref}>
        {rows.map((logos, i) => (
          <div className="companies__row" key={i}>
            <LogoSet logos={logos} />
            <LogoSet logos={logos} clone />
          </div>
        ))}
      </div>
    </section>
  );
}
