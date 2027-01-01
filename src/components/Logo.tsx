import mark from '../assets/logo-mark.svg';
import type_ from '../assets/logo-type.svg';

export default function Logo() {
  return (
    <a className="logo" href="#top" aria-label="TiMN, back to top">
      <img className="logo__mark" src={mark} alt="" />
      <img className="logo__type" src={type_} alt="" />
    </a>
  );
}
