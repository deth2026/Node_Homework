import { db } from '../config/db.js';
import { BaseModel } from './BaseModel.js';

class ProductModel extends BaseModel {

  // GET ALL PRODUCTS
  static async get() {
    const [rows] = await db.query('SELECT * FROM product');
    return rows;
  }

  // FIND PRODUCT BY ID
  static async find(id) {
    const [rows] = await db.query(
      'SELECT * FROM product WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  // CREATE PRODUCT
  static async create(name, price,quantity) {
    const [result] = await db.query(
      'INSERT INTO product (name, price,quantity) VALUES (?, ?,?)',
      [name, price,quantity]
    );

    return {
      id: result.insertId,
      name,
      price,
      quantity
    };
  }

  // UPDATE PRODUCT
  static async update(id, name, price,quantity) {
    const [result] = await db.query(
      'UPDATE product SET name = ?, price = ?, quantity=? WHERE id = ?',
      [name, price,quantity, id]
    );

    if (result.affectedRows === 0) return null;

    return {
      id,
      name,
      price,
      quantity
    };
  }

  // DELETE PRODUCT
  static async delete(id) {
    const [result] = await db.query(
      'DELETE FROM product WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) return null;

    return {
      message: 'Product deleted successfully'
    };
  }
}

export default ProductModel;