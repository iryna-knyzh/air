export interface NavItem {
  label: string;
  to: string;
}

export interface IntroSlide {
  image: string;
  caption: string;
  text: string;
}

export interface ExpertiseItem {
  image: string;
  title: string;
  text: string;
}

export interface ServiceItem {
  number: string;
  items: string[];
}

export interface Testimonial {
  photo: string;
  quote: string;
  name: string;
  company: string;
}
