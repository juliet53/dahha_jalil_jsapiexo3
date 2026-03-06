import connexionPool from "../../config/db.js";
import logger from "../../core/utils/logger.js";
let products = [
  { id: 1, name: "PC Portable", price: 1200 },
  { id: 2, name: "Souris", price: 25 },
];

export const findAll = async () => {
  let connexion;
  try {
    connexion = await connexionPool.getConnection();
    const query = "SELECT * FROM products";
    const row = await connexion.query(query);
    logger.info(`SQL: ${query}`);
    //console.log(row);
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
    const query = "SELECT * FROM products WHERE id = ?";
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
    const query =
      "INSERT INTO products (name, price, category) VALUES (?, ?, ?)";

    const row = await connexion.query(query, [
      data.name,
      data.price,
      data.category,
    ]);
    logger.info(
      `SQL: ${query}  | Params: [${data.name}, ${data.price},${data.category}]`,
    );

    return {
      id: Number(row.insertId),
      name: data.name,
      price: Number(data.price),
      category: data.category,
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
    const query =
      "UPDATE products SET name = ?, price = ?, category = ? WHERE id = ?";

    const row = await connexion.query(query, [
      data.name,
      data.price,
      data.category,
      id,
    ]);
    logger.info(
      `SQL: ${query}  | Params: [${data.name}, ${data.price},${data.category}, ${id}]`,
    );

    if (row.affectedRows === 0) {
      return null;
    }

    return {
      id: Number(id),
      name: data.name,
      price: Number(data.price),
      category: data.category,
    };
  } catch (error) {
    console.error(error.message);
    return null;
  } finally {
    connexion?.release();
  }
};

export const deleteProduct = async (id) => {
  let connexion;
  try {
    connexion = await connexionPool.getConnection();
    const query = "DELETE FROM products WHERE id = ?";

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
