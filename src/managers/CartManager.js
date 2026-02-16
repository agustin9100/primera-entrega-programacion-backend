import fs from "fs/promises";
import ProductManager from "./ProductManager.js";

const path = "./src/data/carts.json";
const productManager = new ProductManager();

export default class CartManager {

  async getCarts() {
    try {
      const data = await fs.readFile(path, "utf-8");
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  async createCart() {
    const carts = await this.getCarts();

    const newId = carts.length > 0
      ? Math.max(...carts.map(c => c.id)) + 1
      : 1;

    const newCart = {
      id: newId,
      products: []
    };

    carts.push(newCart);

    await fs.writeFile(path, JSON.stringify(carts, null, 2));

    return newCart;
  }

  async getCartById(cid) {
    const carts = await this.getCarts();
    return carts.find(c => c.id === Number(cid));
  }

  async addProductToCart(cid, pid) {
    const carts = await this.getCarts();
    const cartIndex = carts.findIndex(c => c.id === Number(cid));

    if (cartIndex === -1) return null;

    const productExists = await productManager.getProductById(pid);
    if (!productExists) {
      throw new Error("El producto no existe");
    }

    const productIndex = carts[cartIndex].products.findIndex(
      p => p.product === Number(pid)
    );

    if (productIndex === -1) {
      carts[cartIndex].products.push({
        product: Number(pid),
        quantity: 1
      });
    } else {
      carts[cartIndex].products[productIndex].quantity++;
    }

    await fs.writeFile(path, JSON.stringify(carts, null, 2));

    return carts[cartIndex];
  }
}
