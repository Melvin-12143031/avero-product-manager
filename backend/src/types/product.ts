export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: string;
  stock_quantity: number;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}
