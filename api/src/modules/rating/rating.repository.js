import connexionPool from "../../config/db.js";
import logger from "../../core/utils/logger.js";

export const findAll = async () => {
  let connexion;
  try {
    connexion = await connexionPool.getConnection();
    const query = "SELECT * FROM ratings";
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
    const query = "SELECT * FROM ratings WHERE rating_id = ?";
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
    const { note, product_id, user_id } = data;
    const query =
      "INSERT INTO ratings (note, product_id, user_id) VALUES (?, ?, ?)";

    const row = await connexion.query(query, [note, product_id, user_id]);
    logger.info(`SQL: ${query} | Params: [${note}, ${product_id}, ${user_id}]`);

    return {
      id: Number(row.insertId),
      note,
      product_id,
      user_id,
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
    const { note, product_id, user_id } = data;
    const query =
      "UPDATE ratings SET note = ?, product_id = ?, user_id = ? WHERE rating_id = ?";

    const row = await connexion.query(query, [note, product_id, user_id, id]);
    logger.info(
      `SQL: ${query}  | Params: [${note}, ${product_id}, ${user_id},${id}]`,
    );

    if (row.affectedRows === 0) {
      return null;
    }

    return {
      id: Number(row.insertId),
      note,
      product_id,
      user_id,
    };
  } catch (error) {
    console.error(error.message);
    return null;
  } finally {
    connexion?.release();
  }
};

export const deleteRating = async (id) => {
  let connexion;
  try {
    connexion = await connexionPool.getConnection();
    const query = "DELETE FROM ratings WHERE rating_id = ?";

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
