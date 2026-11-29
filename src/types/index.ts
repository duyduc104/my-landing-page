/**
 * Common Types and Interfaces for HomeHN Web
 */

export interface NavItem {
  label: string;
  to: string;
  children?: NavItem[];
}

export interface Category {
  slug: string;
  name: string;
}

// Alias for backward compatibility with seed.ts
export type Cat = Category;

export interface Entry {
  type: 'post' | 'page';
  slug: string;
  title: string;
  excerpt: string;
  content?: string | string[];
  image?: string;
  date?: string;
  categories: Category[];
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  slogan: string;
  address: string;
  addressFull: string;
  hotline: string;
  hotline2: string;
  email: string;
  email2: string;
  zalo: string;
  messenger: string;
  socials: {
    facebook: string;
    youtube: string;
    tiktok: string;
  };
  logo: string;
  logoRemote: string;
}
