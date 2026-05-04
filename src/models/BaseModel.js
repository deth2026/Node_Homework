export  class BaseModel {

  static async get() {
    throw new Error("Method 'get()' must be implemented");
  }

  static async find() {
    throw new Error("Method 'find()' must be implemented");
  }

  static async create() {
    throw new Error("Method 'create()' must be implemented");
  }

  static async update() {
    throw new Error("Method 'update()' must be implemented");
  }

  static async delete() {
    throw new Error("Method 'delete()' must be implemented");
  }
}