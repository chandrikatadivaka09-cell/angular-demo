export interface Product {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  oldPrice?: number;
  images: string[];
  category: string;
  subCategory?: string;
  rating: {
    rate: number;
    count: number;
  };
  soldCount?: number;
  availableSizes: {
    size: string;
    available: boolean;
  }[];
}
