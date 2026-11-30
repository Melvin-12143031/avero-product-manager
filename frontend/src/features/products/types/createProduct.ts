export interface CreateProductInput {
  name: string;
  description?: string | null;
  price: string;
  stock_quantity?: number;
  is_active?: boolean;
}
