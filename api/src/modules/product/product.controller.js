import * as productService from "./product.service.js";

export const getAllProducts = async (req, res) => {
  try {
    const products = await productService.getAll();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const productId = parseInt(req.params.id, 10);
    const product = await productService.getById(productId);
    if (!product) {
      console.log(product);
      return res.status(404).json({ error: "Produit introuvable" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const createProduct = async (req, res) => {
  try {
    const newProduct = await productService.create(req.body);

    if (!newProduct) {
      return res.status(400).json({ error: "Erreur création produit" });
    }

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const productId = parseInt(req.params.id, 10);

    const updatedProduct = await productService.update(productId, req.body);

    if (!updatedProduct) {
      return res.status(404).json({ error: "Produit introuvable" });
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error("ERREUR UPDATE:", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const deleted = await productService.deleteProduct(id);

    if (!deleted) {
      return res.status(404).json({ error: "Produit introuvable" });
    }

    res.status(200).json({ message: "Produit supprimé" });
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};
