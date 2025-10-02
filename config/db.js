import { MongoClient } from "mongodb";

export default class DataBase {
  constructor() {
    this.uri = "mongodb://127.0.0.1:27017/Prueba";
    this.options = {};
    this.client = new MongoClient(this.uri, this.options);
  }

  async conectar() {
    try {
      await this.client.connect();
      console.log("Conexion exitosa a mondongoDB");
    } catch (error) {
      throw error;
    }
  }

  desconectar() {
    try {
      this.client.close();
      console.log("Se desconecto con exito");
    } catch (error) {
      throw error;
    }
  }

  obtenerColeccion(nombreColeccion) {
    return this.client.db().collection(nombreColeccion);
  }
}
