import { z } from "zod";

const productSchema = z
  .object({
    name: z.string().trim().min(1).max(150),

    description: z.string().nullable().optional(),

    price: z
      .string()
      .trim()
      .regex(/^\d+(\.\d{1,2})?$/, "Invalid price format")
      .refine((value) => Number(value) > 0, "Price must be greater than zero")
      .refine((value) => {
        const [wholeNumber = ""] = value.split(".");
        return wholeNumber.replace(/^0+/, "").length <= 10;
      }, "Price exceeds the maximum allowed amount"),

    stock_quantity: z.number().int().nonnegative().optional(),

    is_active: z.boolean().optional(),
  })
  .strict();

const updateProductSchema = productSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided",
  );

export { productSchema, updateProductSchema };
export type CreateProductInput = z.infer<typeof productSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
