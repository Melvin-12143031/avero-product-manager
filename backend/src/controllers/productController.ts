import type { Request, Response, NextFunction } from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProductById,
} from "../services/productService.js";
import {
  productSchema,
  updateProductSchema,
} from "../validators/productSchema.js";
import AppError from "../utils/AppError.js";

const getProductsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const products = await getAllProducts();
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

const getProductByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const rawId = req.params.id;
    const id =
      typeof rawId === "string" && rawId.trim() !== "" ? Number(rawId) : NaN;

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        message: "Invalid product ID",
      });
      return;
    }

    const product = await getProductById(id);

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

const createProductController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = productSchema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues,
      });
      return;
    }

    const product = await createProduct(result.data);

    res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    next(error);
  }
};

const updateProductController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const rawId = req.params.id;

    const id =
      typeof rawId === "string" && rawId.trim() !== "" ? Number(rawId) : NaN;

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        message: "Invalid product ID",
      });
      return;
    }

    const result = updateProductSchema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues,
      });
      return;
    }

    const product = await updateProduct(id, result.data);

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    next(error);
  }
};

const deleteProductByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const rawId = req.params.id;

    const id =
      typeof rawId === "string" && rawId.trim() !== "" ? Number(rawId) : NaN;

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        message: "Invalid product ID",
      });
      return;
    }

    const deleted = await deleteProductById(id);

    if (!deleted) {
      throw new AppError("Product not found", 404);
    }

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export {
  getProductsController,
  getProductByIdController,
  createProductController,
  updateProductController,
  deleteProductByIdController,
};
