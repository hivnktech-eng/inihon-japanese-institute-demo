export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}

export interface Course {
  id: string;
  title: string;
  level: string;
  description: string;
  longDescription: string;
  duration: string;
  price: string;
  features: string[];
  image: string;
  isPopular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  socials: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image: string;
  tags: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  category: string;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
}

export interface InstituteData {
  name: string;
  logo: string;
  description: string;
  mission: string;
  vision: string;
  contact: {
    email: string;
    phone: string;
    address: string;
    mapUrl: string;
  };
  socialLinks: {
    facebook: string;
    twitter: string;
    instagram: string;
    linkedin: string;
    youtube: string;
  };
  navigation: NavItem[];
  stats: Stat[];
  courses: Course[];
  testimonials: Testimonial[];
  team: TeamMember[];
  faqs: FAQ[];
  blogPosts: BlogPost[];
  gallery: GalleryItem[];
  reviews: Review[];
  process: ProcessStep[];
  footerLinks: {
    quickLinks: NavItem[];
    courses: NavItem[];
    support: NavItem[];
  };
  ctaContent: {
    title: string;
    description: string;
    buttonText: string;
  };
}
