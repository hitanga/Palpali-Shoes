/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Shoe {
  id: string;
  name: string;
  price: string;
  category: 'Formal' | 'Loafers' | 'Wedding' | 'Custom';
  description: string;
  image: string;
  specs: {
    leather: string;
    welt: string;
    sole: string;
    lining: string;
    lasts: string;
  };
  sizes: number[];
  colors: { name: string; hex: string }[];
}

export interface CraftStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  duration: string;
  artisanSkill: string;
}

export interface Review {
  quote: string;
  author: string;
  role: string;
  location: string;
  avatar: string;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  shoeType: string;
  size: string;
  leatherType: string;
  comments: string;
}
