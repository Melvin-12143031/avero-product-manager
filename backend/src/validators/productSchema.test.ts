import { describe, it, expect } from "vitest";
import { productSchema } from "./productSchema.js";

describe("productSchema", () => {
  it("should accept a valid product name", () => {
    const result = productSchema.safeParse({
      name: "  Wireless Mouse  ",
      description: "Ergonomic wireless mouse",
      price: "850.00",
      stock_quantity: 25,
      is_active: true,
    });

    expect(result.success).toBe(true);
  });

  it("should reject an empty product name", () => {
    const result = productSchema.safeParse({
      name: "",
      price: "850.00",
    });

    expect(result.success).toBe(false);
  });

  it("should reject a zero price", () => {
    const result = productSchema.safeParse({
      name: "Wireless Mouse",
      price: "0.00",
    });

    expect(result.success).toBe(false);
  });

  it("should reject a price with more than 2 decimal places", () => {
    const result = productSchema.safeParse({
      name: "Wireless Mouse",
      price: "850.999",
    });

    expect(result.success).toBe(false);
  });

  it("should accept the maximum supported price", () => {
    const result = productSchema.safeParse({
      name: "Wireless Mouse",
      price: "9999999999.99",
    });

    expect(result.success).toBe(true);
  });

  it("should reject a price exceeding the maximum supported amount", () => {
    const result = productSchema.safeParse({
      name: "Wireless Mouse",
      price: "10000000000.00",
    });

    expect(result.success).toBe(false);
  });

  it("should reject a negative stock quantity", () => {
    const result = productSchema.safeParse({
      name: "Wireless Mouse",
      price: "850.00",
      stock_quantity: -1,
    });

    expect(result.success).toBe(false);
  });

  it("should reject a fractional stock quantity", () => {
    const result = productSchema.safeParse({
      name: "Wireless Mouse",
      price: "850.00",
      stock_quantity: 2.5,
    });

    expect(result.success).toBe(false);
  });

  it("should accept a product without optional fields", () => {
    const result = productSchema.safeParse({
      name: "Wireless Mouse",
      price: "850.00",
    });

    expect(result.success).toBe(true);
  });

  it("should reject unknown properties", () => {
    const result = productSchema.safeParse({
      name: "Wireless Mouse",
      price: "850.00",
      category: "Electronics",
    });

    expect(result.success).toBe(false);
  });
});
