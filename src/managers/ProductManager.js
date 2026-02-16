import fs from "fs/promises";

const path = "./src/data/products.json";

export default class ProductManager {

  async getProducts() {
    try {
      const data = await fs.readFile(path, "utf-8");
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  async getProductById(id) {
    const products = await this.getProducts();
    return products.find(p => p.id === Number(id));
  }

  async addProduct(product) {
    const {
      title,
      description,
      code,
      price,
      status = true,
      stock,
      category,
      thumbnails = []
    } = product;

    if (!title || !description || !code || !price || !stock || !category) {
      throw new Error("Todos los campos obligatorios deben estar completos");
    }

    const products = await this.getProducts();

    if (products.some(p => p.code === code)) {
      throw new Error("El código ya existe");
    }

    const newId = products.length > 0
      ? Math.max(...products.map(p => p.id)) + 1
      : 1;

    const newProduct = {
      id: newId,
      title,
      description,
      code,
      price,
      status,
      stock,
      category,
      thumbnails
    };

    products.push(newProduct);

    await fs.writeFile(path, JSON.stringify(products, null, 2));

    return newProduct;
  }

  async updateProduct(id, updatedFields) {
    const products = await this.getProducts();
    const index = products.findIndex(p => p.id === Number(id));

    if (index === -1) return null;

    delete updatedFields.id;

    products[index] = {
      ...products[index],
      ...updatedFields
    };

    await fs.writeFile(path, JSON.stringify(products, null, 2));

    return products[index];
  }

  async deleteProduct(id) {
    const products = await this.getProducts();
    const exists = products.some(p => p.id === Number(id));

    if (!exists) return false;

    const filtered = products.filter(p => p.id !== Number(id));

    await fs.writeFile(path, JSON.stringify(filtered, null, 2));

    return true;
  }
}
