import connexionPool from "../../config/db.js";
import crypto from "crypto";
import logger from "../../core/utils/logger.js";

export const create = async (clientName) => {
  let connexion;
  try {
    connexion = await connexionPool.getConnection();

    const randomBuffer = crypto.randomBytes(32);
    const plainAPIKey = `lc_live_${randomBuffer.toString("hex")}`;
    const hashedApiKey = crypto
      .createHash("sha256")
      .update(plainAPIKey)
      .digest("hex");

    console.log(hashedApiKey);

    const query = "INSERT INTO apikeys (client_name, apikeyhash) VALUES (?, ?)";
    const row = await connexion.query(query, [clientName, hashedApiKey]);
    console.log(plainAPIKey);

    return {
      id: Number(row.insertId),
      apikey: plainAPIKey,
    };
  } catch (error) {
    console.log(error.message);
  } finally {
    connexion?.release();
  }
};
export const checkClientApiKey = async (apikey) => {
  let connexion;
  try {
    connexion = await connexionPool.getConnection();
    const hashedApiKey = crypto
      .createHash("sha256")
      .update(apikey)
      .digest("hex");
    const query = "SELECT * FROM apikeys WHERE apikeyhash = ? ";
    const row = await connexion.query(query, [hashedApiKey]);
    return row[0];
  } catch (error) {
    console.log(error.message);
  } finally {
    connexion.release();
  }
};
