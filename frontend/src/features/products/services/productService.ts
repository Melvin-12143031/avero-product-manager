import type { Product } from "../types/product";
import type { CreateProductInput } from "../types/createProduct";
import type { UpdateProductInput } from "../types/updateProduct";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";

export const getProducts = async (): Promise<Product[]> => {
  const response = await fetch(`${API_BASE_URL}/api/products`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data: unknown = await response.json();

  return data as Product[];
};

export const createProduct = async (
  productData: CreateProductInput,
): Promise<Product> => {
  const response = await fetch(`${API_BASE_URL}/api/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });

  if (!response.ok) {
    throw new Error("Failed to create product");
  }

  const data: unknown = await response.json();

  if (typeof data !== "object" || data === null || !("product" in data)) {
    throw new Error("Invalid product response");
  }

  return data.product as Product;
};

export const updateProduct = async (
  id: number,
  productData: UpdateProductInput,
): Promise<Product> => {
  const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });

  if (!response.ok) {
    throw new Error("Failed to update product");
  }

  const data: unknown = await response.json();

  if (typeof data !== "object" || data === null || !("product" in data)) {
    throw new Error("Invalid product response");
  }

  return data.product as Product;
};

export const deleteProductById = async (id: number): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete product");
  }
};
