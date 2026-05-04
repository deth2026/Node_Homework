import ProductModel from '../models/ProductModel.js';
import { BaseController } from './BaseController.js';

class ProductController extends BaseController {

  // GET ALL PRODUCTS
  async listProduct(req, res) {
    try {
      const products = await ProductModel.get();

      return this.success(res, 200, "Products retrieved successfully", products);

    } catch (error) {
      return this.error(res, 500, error.message);
    }
  }

  // find ONE PRODUCT
  async getProduct(req, res) {
    try {
      const { id } = req.params;

      const product = await ProductModel.find(id);

      if (!product) {
        return this.error(res, 404, "Product not found");
      }

      return this.success(res, 200, "Product retrieved successfully", product);

    } catch (error) {
      return this.error(res, 500, error.message);
    }
  }

  // CREATE PRODUCT
  async addProduct(req, res) {
    try {
      const { name, price,quantity } = req.body;

      const product = await ProductModel.create(name, price,quantity);

      return this.success(res, 201, "Product created successfully", product);

    } catch (error) {
      return this.error(res, 500, error.message);
    }
  }

  // UPDATE PRODUCT
  async editProduct(req, res) {
    try {
      const { id } = req.params;
      const { name, price,quantity } = req.body;

      const product = await ProductModel.update(id, name, price,quantity);

      if (!product) {
        return this.error(res, 404, "Product not found");
      }

      return this.success(res, 200, "Product updated successfully", product);

    } catch (error) {
      return this.error(res, 500, error.message);
    }
  }

  // DELETE PRODUCT
  async removeProduct(req, res) {
    try {
      const { id } = req.params;

      const result = await ProductModel.delete(id);

      if (!result) {
        return this.error(res, 404, "Product not found");
      }

      return this.success(res, 200, "Product deleted successfully");

    } catch (error) {
      return this.error(res, 500, error.message);
    }
  }
}

export default new ProductController();