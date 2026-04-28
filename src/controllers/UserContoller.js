import UserModel from '../models/UserModel.js';

class UserController {

  async listUsers(req, res) {
    const users = await UserModel.getAll();
    res.json(users);
  }

  async addUser(req, res) {
    const { name } = req.body;

    const user = await UserModel.create(name);
    res.status(201).json(user);
  }

  async editUser(req, res) {
    const { id } = req.params;
    const { name } = req.body;

    const user = await UserModel.update(id, name);
    res.json(user);
  }

  async removeUser(req, res) {
    const { id } = req.params;

    const result = await UserModel.delete(id);
    res.json(result);
  }
}

export default new UserController();