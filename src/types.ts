/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Medicine {
  id: string;
  name: string;
  category: string;
  price: number;
  mrp: number;
  packSize: string;
  inStock: boolean;
  requiresPrescription: boolean;
  manufacturer: string;
  alternatives?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CartItem {
  medicine: Medicine;
  quantity: number;
}
