import { Productos } from "../models/Productos.js";

export const createProduct = async (req, res) => {
  try {
    const {
      name,
      cantidad_stock,
      sku,
      precio,
      descripcion,
      categoria,
      stock_minimo,
    } = req.body;
    const newProduct = await Productos.create({
      name,
      cantidad_stock,
      sku,
      precio,
      descripcion,
      categoria,
      stock_minimo,
    });
    res.status(201).json(newProduct);
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ message: "Error creating product" });
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await Productos.findAll();
    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Error fetching products" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      cantidad_stock,
      sku,
      precio,
      descripcion,
      categoria,
      stock_minimo,
    } = req.body;
    const product = await Productos.findByPk(id);
    if (!product)
      return res.status(404).json({ message: "Producto no encontrado" });
    await product.update({
      name,
      cantidad_stock,
      sku,
      precio,
      descripcion,
      categoria,
      stock_minimo,
    });
    res.status(200).json(product);
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ message: "Error updating product" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Productos.findByPk(id);
    if (!product)
      return res.status(404).json({ message: "Producto no encontrado" });
    await product.destroy();
    res.status(200).json({ message: "Producto eliminado" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ message: "Error deleting product" });
  }
};
