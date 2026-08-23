export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  features: string[];
  whatsIncluded: string[];
  idealFor: string[];
  benefits: string[];
  requirements: string[];
  faqs: ProductFaq[];
  price: number;
  currency?: string;
  previewImages: string[];
  purchaseUrl?: string;
  featured: boolean;
}
