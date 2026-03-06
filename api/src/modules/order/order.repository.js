import connexionPool from "../../config/db.js";
import logger from "../../core/utils/logger.js";

export const findAll = async () => {
  let connexion;
  try {
    connexion = await connexionPool.getConnection();
    const query = "SELECT * FROM orders";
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
    const query = "SELECT * FROM orders WHERE order_id = ?";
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
    const { user_id, product_id } = data;
    const query = "INSERT INTO orders (user_id, product_id) VALUES (?, ?)";

    const row = await connexion.query(query, [user_id, product_id]);
    logger.info(`SQL: ${query} | Params: [${user_id}, ${product_id}]`);

    return {
      order_id: Number(row.insertId),
      user_id,
      product_id,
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
    const { user_id, product_id } = data;
    const query =
      "UPDATE orders SET user_id = ?, product_id = ? WHERE order_id = ?";

    const row = await connexion.query(query, [
      data.user_id,
      data.product_id,
      id,
    ]);
    logger.info(`SQL: ${query}  | Params: [${user_id}, ${product_id},${id}]`);

    if (row.affectedRows === 0) {
      return null;
    }

    return {
      order_id: id,
      user_id,
      product_id,
    };
  } catch (error) {
    console.error(error.message);
    return null;
  } finally {
    connexion?.release();
  }
};

export const deleteOrders = async (id) => {
  let connexion;
  try {
    connexion = await connexionPool.getConnection();
    const query = "DELETE FROM orders WHERE order_id = ?";

    const row = await connexion.query(query, [id]);
    logger.info(`SQL: ${query} | Params: [${id}]`);

    if (row.affectedRows === 0) {
      return null;
    }

    return true;
  } catch (error) {
    console.error(error.message);
    return null;
  } finally {
    connexion?.release();
  }
};
