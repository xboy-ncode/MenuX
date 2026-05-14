export interface Product {
  _id: string;
  sku: string;
  name: string;
  price: number;
  image: any;
  description?: string;
  category?: string;
  businessType?: 'fast-food' | 'tech' | 'bakery';
  featured?: boolean;
  images?: any[];
  specs?: { label: string; value: string }[];
}

export interface CartItem extends Product {
  quantity: number;
}