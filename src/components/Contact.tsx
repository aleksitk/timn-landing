import { useState } from 'react';
import type { FormEvent } from 'react';
import { useReveal } from '../hooks';
import map from '../assets/world-map.svg';
import glow from '../assets/contact-glow.svg';
import SectionHeading from './SectionHeading';
import './Contact.css';

export default function Contact() {
  const ref = useReveal<HTMLFormElement>();
  const [status, setStatus] = useState('');

  // Front end only: connect the real endpoint here.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('Nothing was sent: this form is not connected to a backend yet.');
  };

  return (
    <section className="contact" id="contact">
      <div className="contact__inner">
        <span className="contact__spark" aria-hidden="true" />
        <span className="contact__spark contact__spark--right" aria-hidden="true" />
        <SectionHeading strong="Tell Us" rest=" What you wish to build" className="heading--italic">
          <b>TiMN</b> bridges this divide with a <b>fully integrated Digital lifecycle.</b>
        </SectionHeading>
        <div className="contact__map" aria-hidden="true">
          <img src={map} alt="" />
          <img src={glow} alt="" />
        </div>
        <form className="contact__form reveal" ref={ref} onSubmit={onSubmit}>
          <input name="name" placeholder="Your Name" aria-label="Your name" autoComplete="name" required />
          <input name="company" placeholder="Company Name" aria-label="Company name" autoComplete="organization" />
          <input name="email" type="email" placeholder="Email" aria-label="Email" autoComplete="email" required />
          <input name="budget" placeholder="Budget" aria-label="Budget" />
          <textarea name="details" placeholder="Project Details" aria-label="Project details" required />
          <button type="submit">Send Request</button>
          <p className="contact__status" role="status">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
