import { ObjectId } from "mongodb";
import db from "../config/db.js";

export default class userDAO {
  constructor() {
    this.db = new db();
    this.collection = this.db.obtenerColeccion("users");
  }

  async crear(user) {
    const result = await this.collection.insertOne(user);
    return result.insertedId;
  }

  async obtenerTodos() {
    const users = await this.collection.find().toArray();
    return users;
  }

  async obtenerPorId(id) {
    const user = await this.collection.findOne({ _id: new ObjectId(id) });
    return user;
  }
  async actualizar(id, user) {
    await this.collection.updateOne({ _id: new ObjectId(id) }, { $set: user });
    return "usuario actualizado correctamente";
  }

  async eliminar(id) {
    const result = await this.collection.deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }
}
