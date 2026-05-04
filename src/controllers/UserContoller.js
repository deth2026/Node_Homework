import UserModel from '../models/UserModel.js';
import { BaseController } from './BaseController.js';

class UserController extends BaseController {

  // GET ALL USERS
  async listUsers(req, res) {
    try {
      const users = await UserModel.get();
      return this.success(res, 200, 'Users retrieved successfully', users);

    } catch (error) {
      return this.error(res, 500, error.message);
    }
  }

  // GET ONE USER 
  async getUser(req, res) {
    try {
      const { id } = req.params;
      const user = await UserModel.find(id);
      if (!user) {
        return this.error(res, 404, "User not found");
      }
      return this.success(res, 200, "User retrieved successfully", user);

    } catch (error) {
      return this.error(res, 500, error.message);
    }
  }

  // CREATE USER
  async addUser(req, res) {
    try {
      const { name } = req.body;

      const user = await UserModel.create(name);

      return this.success(res, 201, "User created successfully", user);

    } catch (error) {
      return this.error(res, 500, error.message);
    }
  }

  // UPDATE USER
  async editUser(req, res) {
    try {
      const { id } = req.params;
      const { name } = req.body;

      const user = await UserModel.update(id, name);

      if (!user) {
        return this.error(res, 404, "User not found");
      }

      return this.success(res, 200, "User updated successfully", user);

    } catch (error) {
      return this.error(res, 500, error.message);
    }
  }

  // DELETE USER
  async removeUser(req, res) {
    try {
      const { id } = req.params;

      const result = await UserModel.delete(id);

      if (!result) {
        return this.error(res, 404, "User not found");
      }

      return this.success(res, 200, "User deleted successfully");

    } catch (error) {
      return this.error(res, 500, error.message);
    }
  }
}

export default new UserController();