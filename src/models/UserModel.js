import { db } from '../config/db.js';
import { BaseModel } from './BaseModel.js';

class UserModel extends BaseModel {

  // GET ALL USERS
  static async get() {
    const [rows] = await db.query('SELECT * FROM users');
    return rows;
  }

  // FIND USER BY ID
  static async find(id) {
    const [rows] = await db.query(
      'SELECT * FROM users WHERE id = ?',
      [id]
    );

    return rows[0] || null;
  }

  // CREATE USER
  static async create(name) {
    const [result] = await db.query(
      'INSERT INTO users (name) VALUES (?)',
      [name]
    );

    return {
      id: result.insertId,
      name
    };
  }

  // UPDATE USER
  static async update(id, name) {
    const [result] = await db.query(
      'UPDATE users SET name = ? WHERE id = ?',
      [name, id]
    );

    if (result.affectedRows === 0) {
      return null;
    }

    return {
      id,
      name
    };
  }

  // DELETE USER
  static async delete(id) {
    const [result] = await db.query(
      'DELETE FROM users WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return null;
    }

    return {
      message: 'User deleted successfully'
    };
  }
}

export default UserModel;