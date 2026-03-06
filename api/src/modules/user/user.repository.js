import connexionPool from "../../config/db.js";
import logger from "../../core/utils/logger.js";

export const findAll = async () => {
  let connexion;
  try {
    connexion = await connexionPool.getConnection();
    const query = "SELECT * FROM users";
    const row = await connexion.query(query);
    logger.info(`SQL: ${query}`);
    return row;
  } catch (error) {
    console.error(error.message);
  } finally {
    connexion?.release();
  }
};

export const findById = async (id) => {
  let connexion;
  try {
    connexion = await connexionPool.getConnection();
    const query = "SELECT * FROM users WHERE user_id = ?";
    const row = await connexion.query(query, [id]);
    logger.info(`SQL: ${query} | Params: [${id}]`);
    return row[0];
  } catch (error) {
    console.error(error.message);
  } finally {
    connexion?.release();
  }
};

export const create = async (data) => {
  let connexion;
  try {
    connexion = await connexionPool.getConnection();
    const { email, password } = data;
    const query = "INSERT INTO users (email, password) VALUES (?, ?)";

    const row = await connexion.query(query, [email, password]);
    logger.info(`SQL: ${query} | Params: [${email}, ${password}]`);

    return {
      user_id: Number(row.insertId),
      email,
      password,
    };
  } catch (error) {
    console.error(error.message);
    return null;
  } finally {
    connexion?.release();
  }
};

export const update = async (id, data) => {
  let connexion;
  try {
    connexion = await connexionPool.getConnection();
    const { email, password } = data;
    const query = "UPDATE users SET email = ?, password = ? WHERE user_id = ?";

    const row = await connexion.query(query, [data.email, data.password, id]);
    logger.info(`SQL: ${query}  | Params: [${email}, ${password},${id}]`);

    if (row.affectedRows === 0) {
      return null;
    }

    return {
      user_id: id,
      email,
      password,
    };
  } catch (error) {
    console.error(error.message);
    return null;
  } finally {
    connexion?.release();
  }
};

export const deleteUser = async (id) => {
  let connexion;
  try {
    connexion = await connexionPool.getConnection();
    const query = "DELETE FROM users WHERE user_id = ?";

    const row = await connexion.query(query, [id]);
    logger.info(`SQL: ${query} | Params: [${id}]`);

    if (row.affectedRows === 0) {
      return null;
    }

    return true;
  } catch (error) {
    throw error;
  } finally {
    connexion?.release();
  }
};
