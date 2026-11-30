import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";

describe("GET /api/products", () => {
  it("should return all products", async () => {
    const response = await request(app).get("/api/products");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);

    const product = response.body[0];

    expect(product).toHaveProperty("id");
    expect(product).toHaveProperty("name");
    expect(product).toHaveProperty("description");
    expect(product).toHaveProperty("price");
    expect(product).toHaveProperty("stock_quantity");
    expect(product).toHaveProperty("is_active");
    expect(product).toHaveProperty("created_at");
    expect(product).toHaveProperty("updated_at");
  });

  it("should return a product by ID", async () => {
    const response = await request(app).get("/api/products/1");

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(1);
    expect(response.body.name).toBe("Wireless Mouse");
  });

  it("should return 404 when product does not exist", async () => {
    const response = await request(app).get("/api/products/999");

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Product not found");
  });

  it("should return 400 when product ID is invalid", async () => {
    const response = await request(app).get("/api/products/abc");

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Invalid product ID");
  });
});
