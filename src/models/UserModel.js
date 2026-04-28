import { db } from '../config/db.js';

class UserModel {

  static async getAll() {
    const [rows] = await db.query('SELECT * FROM users');
    return rows;
  }


  static async create(name) {
    const [result] = await db.query(
      'INSERT INTO users(name) VALUES(?)',
      [name]
    );
    return { id: result.insertId, name };
  }


  static async update(id, name) {
    await db.query(
      'UPDATE users SET name = ? WHERE id = ?',
      [name, id]
    );
    return { id, name };
  }

  
  static async delete(id) {
    await db.query(
      'DELETE FROM users WHERE id = ?',
      [id]
    );
    return { message: 'User deleted successfully' };
  }
}

export default UserModel;