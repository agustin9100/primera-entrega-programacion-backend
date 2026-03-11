import { Router } from "express";
import ProductManager from "../ProductManager.js";

const router = Router();
const productManager = new ProductManager("./src/products.json");

export default (io) => {

  router.get("/", async (req, res) => {
    const products = await productManager.getProducts();
    res.json(products);
  });

  router.post("/", async (req, res) => {
    const newProduct = req.body;
    await productManager.addProduct(newProduct);

    const products = await productManager.getProducts();
    io.emit("updateProducts", products); 

    res.status(201).json(newProduct);
  });

  router.delete("/:pid", async (req, res) => {
    const { pid } = req.params;

    await productManager.deleteProduct(pid);

    const products = await productManager.getProducts();
    io.emit("updateProducts", products); 

    res.json({ message: "Producto eliminado" });
  });

  return router;
};
