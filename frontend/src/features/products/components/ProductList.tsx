import { useEffect, useState } from "react";
import type { Product } from "../types/product";
import { getProducts, deleteProductById } from "../services/productService";
import "./ProductList.css";
import ProductForm from "./ProductForm";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";

import { IconPencil, IconTrash } from "@tabler/icons-react";

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const handleProductSaved = (savedProduct: Product) => {
    setProducts((prevProducts) => {
      const productExists = prevProducts.some(
        (product) => product.id === savedProduct.id,
      );

      if (productExists) {
        return prevProducts.map((product) =>
          product.id === savedProduct.id ? savedProduct : product,
        );
      }

      return [...prevProducts, savedProduct];
    });

    setEditingProduct(null);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  const handleDeleteProduct = (product: Product) => {
    setDeleteError(null);
    setProductToDelete(product);
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) return;

    setIsDeleting(true);
    setDeleteError(null);

    try {
      await deleteProductById(productToDelete.id);

      setProducts((prevProducts) =>
        prevProducts.filter((product) => product.id !== productToDelete.id),
      );

      setProductToDelete(null);
    } catch (error) {
      setDeleteError(
        error instanceof Error ? error.message : "An unexpected error occurred",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    if (isDeleting) return;

    setProductToDelete(null);
    setDeleteError(null);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (isLoading) {
    return <p className="product-message">Loading products...</p>;
  }

  if (error) {
    return <p className="product-message">{error}</p>;
  }

  return (
    <section className="product-section">
      <div className="product-section-header">
        <h2>Products</h2>
      </div>

      <ProductForm
        key={editingProduct?.id ?? "new"}
        onSuccess={handleProductSaved}
        onCancel={handleCancelEdit}
        product={editingProduct}
      />

      {products.length === 0 ? (
        <p className="product-empty">No products found.</p>
      ) : (
        <div className="product-table-wrapper">
          <table className="product-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>
                    ₱
                    {Number(product.price).toLocaleString("en-PH", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </td>
                  <td>{product.stock_quantity}</td>
                  <td>
                    <span
                      className={`product-status ${
                        product.is_active ? "active" : "inactive"
                      }`}
                    >
                      {product.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    <div className="product-table-actions">
                      <button
                        className="product-action-button"
                        type="button"
                        onClick={() => handleEditProduct(product)}
                        aria-label={`Edit ${product.name}`}
                        title="Edit product"
                      >
                        <IconPencil size={18} stroke={1.8} />
                      </button>

                      <button
                        className="product-action-button product-action-delete"
                        type="button"
                        onClick={() => handleDeleteProduct(product)}
                        aria-label={`Delete ${product.name}`}
                        title="Delete product"
                      >
                        <IconTrash size={18} stroke={1.8} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        isOpen={productToDelete !== null}
        title="Delete product?"
        message={
          productToDelete
            ? `Are you sure you want to delete "${productToDelete.name}"? This action cannot be undone.`
            : ""
        }
        isLoading={isDeleting}
        error={deleteError}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </section>
  );
};

export default ProductList;
