import { Product } from './product.model';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
}

export interface CartSummary {
  subtotal: number;
  tax: number;
  total: number;
  itemCount: number;
}
