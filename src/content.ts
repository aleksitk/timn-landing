import workVittaverse from './assets/work-vittaverse.webp';
import workShop from './assets/work-shop.webp';
import iconWeb from './assets/icons/web.svg';
import iconMobile from './assets/icons/mobile.svg';
import iconUxui from './assets/icons/uxui.svg';
import iconPerformance from './assets/icons/performance.svg';
import iconBranding from './assets/icons/branding.svg';

export const nav = [
  { label: 'Our Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About Us', href: '#about' },
];

export const stats = [
  { title: '80+ Corporate Clients', text: 'Demonstrated market validation across diverse industry sectors.' },
  { title: '9M+ Platform Views', text: 'High-visibility output on top global digital industry platforms.' },
  {
    title: 'End-to-End Service Stack',
    text: 'Branding, UI/UX, native app development, and performance marketing under one roof.',
  },
];

export const works = [
  {
    tag: 'Brand Identity',
    tagColor: '#9f3333',
    title: 'Vittaverse',
    subtitle: 'Crypto Currency',
    text: 'Vittaverse is fully regulated, licensed, and insured. This allows our users to trade with peace of mind.',
    image: workVittaverse,
    alt: 'Vittaverse brand guidelines cover',
  },
  {
    tag: 'E-commerce',
    tagColor: '#8f4121',
    title: 'WEB DESIGN',
    subtitle: 'Shopify Platform',
    text: 'Interface elements include input controls, navigational and informational component and containers.',
    image: workShop,
    alt: 'Product page of an online shoe store',
  },
];

export type Service = {
  id: string;
  name: string;
  text: string;
  points: [string, string];
  icon?: string;
  /** The mobile frame shows an icon where the desktop frame leaves the box empty. */
  mobileIcon?: string;
  /** Position in the mobile frame; services without one are not in it. */
  mobileOrder?: number;
};

export const services: Service[] = [
  {
    id: 'branding',
    name: 'Full Branding',
    text: 'We’ll develop an identity that resonates with your audience & stands the test of time.',
    points: ['Multiple Logo Variations', 'Detailed Brand Guidelines'],
    mobileIcon: iconBranding,
    mobileOrder: 2,
  },
  {
    id: 'web',
    name: 'Web Design & Development',
    text: 'A full-scale, custom-built website . Designed and developed for brands that demand a unique digital presence.',
    points: ['Custom UX/UI Design', 'Front-End & Back-End Development'],
    icon: iconWeb,
    mobileOrder: 1,
  },
  {
    id: 'mobile',
    name: 'Mobile APP',
    text: 'User-friendly mobile app interfaces built for a smooth experience. feel effortless to use - both iOS and Android.',
    points: ['Native Apps for iOS & Android', 'Further Feature Development'],
    icon: iconMobile,
    mobileOrder: 3,
  },
  {
    id: 'strategy',
    name: 'Strategic Planning',
    text: 'Comprehensive customer needs Analysis, Market research & product Vision Mapping.',
    points: ['Market Research & Analysis', 'Product Vision Map'],
  },
  {
    id: 'uxui',
    name: 'UX/UI',
    text: 'Integration for Sustainable & Aesthetically pleasing User experiences.',
    points: ['High-Fidelity Mockups & Prototype', 'Design System Essentials'],
    icon: iconUxui,
  },
  {
    id: 'performance',
    name: 'Performance Marketing',
    text: 'Full-cycle marketing strategies encompassing Meta Business Suite management.',
    points: ['Meta Business Suite', 'Performance Ad Creation'],
    icon: iconPerformance,
  },
];

// The design only contains the first answer.
const ANSWER_PENDING = 'Placeholder: the answer to this question is not in the design yet.';

export const faqs = [
  {
    q: 'Do you possess the knowledge to help me with my project?',
    a: 'Honest answer is: we don’t know until you tell us what your project is about. We have gained a lot of experience during the past years working with global brands like Upgaming, Benefits or Hyundai, but also with startup’s in the US or Canada. We have already provided solutions for almost all industries and we have talented people with a lot of expertise at TiMN. Please get in touch and we are pretty sure to find a way to support you and your project.',
  },
  { q: 'Do you also provide a creative concept for videos and images?', a: ANSWER_PENDING },
  { q: 'How can I get a proposal?', a: ANSWER_PENDING },
  { q: 'Do you provide only design for my project, or development as well?', a: ANSWER_PENDING },
];
