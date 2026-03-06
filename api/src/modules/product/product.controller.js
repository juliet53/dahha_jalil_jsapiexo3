import * as productService from "./product.service.js";

export const getAllProducts = async (req, res, next) => {
  try {
    const products = await productService.getAll();
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const productId = parseInt(req.params.id, 10);
    const product = await productService.getById(productId);
    if (!product) {
      const error = new Error("Produit introuvable");
      error.statusCode = 404;
      return next(error);
    }
    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const newProduct = await productService.create(req.body);

    if (!newProduct) {
      const error = new Error("Erreur création produit");
      error.statusCode = 400;
      return next(error);
    }

    res.status(201).json(newProduct);
  } catch (err) {
    next(err);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const productId = parseInt(req.params.id, 10);

    const updatedProduct = await productService.update(productId, req.body);

    if (!updatedProduct) {
      const error = new Error("Produit introuvable");
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json(updatedProduct);
  } catch (err) {
    next(err);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const deleted = await productService.deleteProduct(id);

    if (!deleted) {
      const error = new Error("Produit introuvable");
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({ message: "Produit supprimé" });
  } catch (err) {
    next(err);
  }
};
