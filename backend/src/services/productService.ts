import pool from "../config/database.js";
import type { Product } from "../types/product.js";
import type { CreateProductInput } from "../validators/productSchema.js";
import type { UpdateProductInput } from "../validators/productSchema.js";

const getAllProducts = async (): Promise<Product[]> => {
  const result = await pool.query<Product>(
    `
   SELECT
      id,
      name,
      description,
      price,
      stock_quantity,
      is_active,
      created_at,
      updated_at
    FROM products
    ORDER BY id ASC
    `,
  );

  return result.rows;
};

const getProductById = async (id: number): Promise<Product | null> => {
  const result = await pool.query<Product>(
    `
    SELECT
      id,
      name,
      description,
      price,
      stock_quantity,
      is_active,
      created_at,
      updated_at
    FROM products
    WHERE id = $1
    `,
    [id],
  );

  return result.rows[0] ?? null;
};

const createProduct = async (
  productData: CreateProductInput,
): Promise<Product> => {
  const { name, description, price, stock_quantity, is_active } = productData;

  const result = await pool.query<Product>(
    `
        INSERT INTO products (
            name,
            description,
            price,
            stock_quantity,
            is_active
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING
            id,
            name,
            description,
            price,
            stock_quantity,
            is_active,
            created_at,
            updated_at
        `,
    [name, description ?? null, price, stock_quantity ?? 0, is_active ?? true],
  );

  const product = result.rows[0];

  if (!product) {
    throw new Error("Failed to create product");
  }
  return product;
};

const updateProduct = async (
  id: number,
  productData: UpdateProductInput,
): Promise<Product | null> => {
  const fields: string[] = [];
  const values: (string | number | boolean | null)[] = [];

  const columnMap: Record<keyof UpdateProductInput, string> = {
    name: "name",
    description: "description",
    price: "price",
    stock_quantity: "stock_quantity",
    is_active: "is_active",
  };

  for (const key of Object.keys(productData) as (keyof UpdateProductInput)[]) {
    const value = productData[key];
    if (value === undefined) {
      continue;
    }

    values.push(value);
    fields.push(`${columnMap[key]} = $${values.length}`);
  }

  values.push(id);

  const query = `
  UPDATE products
  SET ${fields.join(", ")},
      updated_at = CURRENT_TIMESTAMP
  WHERE id = $${values.length}
  RETURNING
    id,
    name,
    description,
    price,
    stock_quantity,
    is_active,
    created_at,
    updated_at
`;

  const result = await pool.query<Product>(query, values);

  return result.rows[0] ?? null;
};

const deleteProductById = async (id: number): Promise<Product | null> => {
  const result = await pool.query<Product>(
    `
    DELETE FROM products
    WHERE id = $1
    RETURNING
      id,
      name,
      description,
      price,
      stock_quantity,
      is_active,
      created_at,
      updated_at
    `,
    [id],
  );

  return result.rows[0] ?? null;
};

export {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProductById,
};
