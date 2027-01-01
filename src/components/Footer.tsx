import mark from '../assets/logo-mark.svg';
import type_ from '../assets/logo-type.svg';
import phone from '../assets/icons/phone.svg';
import mail from '../assets/icons/mail.svg';
import facebook from '../assets/icons/facebook.svg';
import x from '../assets/icons/x.svg';
import instagram from '../assets/icons/instagram.svg';
import './Footer.css';

// Social profile addresses are not in the design; replace the "#" links.
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <address>
          <strong>Georiga , Tbilisi</strong>
          <span>Berbuki Street 7 - 0117</span>
          <a className="footer__phone" href="tel:+995599234077">
            <img src={phone} alt="" /> + 995 599 234 077
          </a>
          <div className="footer__social">
            <a href="#" aria-label="Facebook">
              <img src={facebook} alt="" />
            </a>
            <a href="#" aria-label="X">
              <img src={x} alt="" />
            </a>
            <a href="#" aria-label="Instagram">
              <img src={instagram} alt="" />
            </a>
          </div>
        </address>
        <a className="footer__logo" href="#top" aria-label="TiMN, back to top">
          <img src={mark} alt="" />
          <img src={type_} alt="" />
        </a>
        <nav aria-label="Footer">
          <a href="#portfolio">Works</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </nav>
        <nav className="footer__profiles" aria-label="Profiles">
          <a href="#">Linkedin</a>
          <a href="#">Dribbble</a>
          <a href="#">Behance</a>
        </nav>
        <div className="footer__bar">
          <a href="#contact">Contact Us</a>
          <a className="footer__mail" href="mailto:hi@timn.ge">
            <img src={mail} alt="" /> Hi@TiMN.GE
          </a>
          <span>All rights reserved © 2027</span>
        </div>
      </div>
    </footer>
  );
}
