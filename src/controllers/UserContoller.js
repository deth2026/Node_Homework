import UserModel from '../models/UserModel.js';
import { BaseController } from './baseController.js';

class UserController extends BaseController {

  async listUsers(req, res) {
    try {
      const users = await UserModel.getAll();
      return this.success(res, 200, 'Users retrieved successfully', users);

    } catch (error) {
      return this.error(res, 500, error.message);
    }
  }

async addUser(req, res) {
  try {
    const { name } = req.body;
    const users = await UserModel.create(name);
    return this.success(res, 201, "User created successfully", users);

  } catch (error) {
    return this.error(res, 500, error.message);
  }
}

  async editUser(req, res) {
    try {
      const { id } = req.params;
      const { name } = req.body;
      const users = await UserModel.update(id, name);

      if (!users) {
        return this.error(res, 404, "User not found");
      }

      return this.success(res, 200, "User updated successfully", users);

    } catch (error) {
      return this.error(res, 500, error.message);
    }
  }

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