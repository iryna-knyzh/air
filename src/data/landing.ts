import { asset } from '../utils/asset';
import type {
  ExpertiseItem,
  IntroSlide,
  NavItem,
  ServiceItem,
  Testimonial,
} from '../types';

export const navItems: NavItem[] = [
  { label: 'About us', to: '#who-we-are' },
  { label: 'Services', to: '#services' },
  { label: 'Testimonials', to: '#testimonials' },
  { label: 'Contact Us', to: '#contact' },
];

export const footerNavItems: NavItem[] = [
  { label: 'About us', to: '#who-we-are' },
  { label: 'Home', to: '#top' },
  { label: 'Work', to: '#services' },
  { label: 'Services', to: '#services' },
  { label: 'Contact Us', to: '#contact' },
];

export const introSlides: IntroSlide[] = [
  {
    image: asset('img/air/hero.jpg'),
    caption: 'Intro',
    text: 'By the same illusion which lifts the horizon.',
  },
  {
    image: asset('img/air/hero2.jpg'),
    caption: 'Intro',
    text: 'Bold ideas, crafted to move your brand forward.',
  },
  {
    image: asset('img/air/hero3.jpg'),
    caption: 'Intro',
    text: 'Strategy and creativity, united in every project.',
  },
];

export const expertiseItems: ExpertiseItem[] = [
  {
    image: asset('img/air/expertise-branding.png'),
    title: 'Branding',
    text: 'We create additional value for companies, products, services as well as verbal and visual ways to deliver it to the audience.',
  },
  {
    image: asset('img/air/expertise-communication.png'),
    title: 'Communication',
    text: 'We strive to create communications that can increase media performance. We use everything — words, meanings, stories, art, movies.',
  },
  {
    image: asset('img/air/expertise-strategy.png'),
    title: 'Strategy',
    text: 'We create business growth strategies, from the moment of its birth to the achievement of the necessary business indicators.',
  },
];

export const serviceItems: ServiceItem[] = [
  {
    number: '001',
    items: [
      'Brand Development',
      'Copywriting',
      'Logo & Webite Design',
      'Packaging',
    ],
  },
  {
    number: '002',
    items: [
      'Сontent Production',
      'Graphic Design',
      'Video Production',
      'Post Production',
    ],
  },
  {
    number: '003',
    items: [
      'Marketing Strategy',
      'Email Marketing',
      'Paid Advertising',
      'Blog Content & SEO',
    ],
  },
  {
    number: '004',
    items: [
      'Digital Communications',
      'Influencer Marketing',
      'Product Placements',
      'Strategic Partnerships',
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    photo: asset('img/air/testimonial-1.png'),
    quote:
      'AIR’s ideas are refreshing and out of the box. Authentic team that focuses on the important path of the brand.',
    name: 'Tal Gilad',
    company: 'Teach for America',
  },
  {
    photo: asset('img/air/testimonial-2.png'),
    quote:
      'AIR is an exceptional agency that leads with creative talent, first-class account servicing.',
    name: 'Azadeh Hawkins',
    company: 'Hawkins Consulting',
  },
  {
    photo: asset('img/air/testimonial-3.png'),
    quote:
      'AIR raises the agency bar to stratospheric heights on both creative output and client service.',
    name: 'Michel Grover',
    company: 'Hulu',
  },
];
