import db from "./config/db.js";
import userDAO from "./dao/userDao.js";

(async function () {
  const dbs = new db();
  const userdao = new userDAO();

  try {
    await dbs.conectar();

    // CREAR
    const id1 = await userdao.crear({ username: "jorge", password: "1234" });
    const id2 = await userdao.crear({ username: "manuel", password: "1234" });
    console.log("IDs creados:", id1, id2);

    // OBTENER TODOS
    const todos = await userdao.obtenerTodos();
    console.log("Todos los usuarios:", todos);

    // OBTENER POR ID
    const uno = await userdao.obtenerPorId(id1);
    console.log("Usuario por ID:", uno);

    // ACTUALIZAR
    const act = await userdao.actualizar(id1, { username: "jorge actualizado", password: "4321" });
    console.log(act);

    const actualizado = await userdao.obtenerPorId(id1);
    console.log("Usuario actualizado:", actualizado);

    // ELIMINAR
    const eliminado = await userdao.eliminar(id2);
    console.log("Eliminado:", eliminado);

    const despues = await userdao.obtenerTodos();
    console.log("Usuarios despues de eliminar:", despues);

  } catch (error) {
    console.error("Errorsito:", error);
  } finally {
    await dbs.desconectar();
  }
})();