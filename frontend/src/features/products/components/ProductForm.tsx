import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { Product } from "../types/product";
import type { CreateProductInput } from "../types/createProduct";
import { createProduct, updateProduct } from "../services/productService";
import "./ProductForm.css";

interface ProductFormProps {
  onSuccess: (product: Product) => void;
  onCancel?: () => void;
  product?: Product | null;
}

const ProductForm = ({
  onSuccess,
  onCancel,
  product = null,
}: ProductFormProps) => {
  const [formData, setFormData] = useState<CreateProductInput>(() => {
    if (product) {
      return {
        name: product.name,
        description: product.description ?? "",
        price: product.price,
        stock_quantity: product.stock_quantity,
        is_active: product.is_active,
      };
    }

    return {
      name: "",
      description: "",
      price: "",
      stock_quantity: 0,
      is_active: true,
    };
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: name === "stock_quantity" ? Number(value) : value,
    }));
  };

  const handleActiveChange = (event: ChangeEvent<HTMLInputElement>) => {
    setFormData((prevData) => ({
      ...prevData,
      is_active: event.target.checked,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const savedProduct = product
        ? await updateProduct(product.id, formData)
        : await createProduct(formData);

      onSuccess(savedProduct);

      if (!product) {
        setFormData({
          name: "",
          description: "",
          price: "",
          stock_quantity: 0,
          is_active: true,
        });
      }
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "An unexpected error occurred",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="product-form-field">
        <label htmlFor="name">Product Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          required
          maxLength={150}
        />
      </div>

      <div className="product-form-field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description ?? ""}
          onChange={handleChange}
        />
      </div>

      <div className="product-form-field">
        <label htmlFor="price">Price</label>
        <input
          id="price"
          name="price"
          type="text"
          inputMode="decimal"
          value={formData.price}
          onChange={handleChange}
          required
        />
      </div>

      <div className="product-form-field">
        <label htmlFor="stock_quantity">Stock Quantity</label>
        <input
          id="stock_quantity"
          name="stock_quantity"
          type="number"
          min="0"
          step="1"
          value={formData.stock_quantity ?? 0}
          onChange={handleChange}
        />
      </div>

      <div className="product-form-checkbox">
        <label>
          <input
            type="checkbox"
            checked={formData.is_active ?? true}
            onChange={handleActiveChange}
          />
          Active Product
        </label>
      </div>

      {error && (
        <p className="product-form-error" role="alert">
          {error}
        </p>
      )}

      <div className="product-form-actions">
        {product && onCancel && (
          <button
            className="product-form-cancel"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}

        <button
          className="product-form-submit"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "Saving..."
            : product
              ? "Save Changes"
              : "Create Product"}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
