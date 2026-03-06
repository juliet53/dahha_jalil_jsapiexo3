import { checkClientApiKey } from "../../modules/apikey/apikey.repository.js";

export const authapi = async (req, res, next) => {
  try {
    const apikey = req.headers["x-api-key"];
    if (!apikey) {
      return res.status(401).json({
        error: "Api key manquante",
      });
    }
    const client = await checkClientApiKey(apikey);
    if (!client) {
      return res.status(403).json({
        error: "Api key invalide",
      });
    }
    req.client = client;
    next();
  } catch (error) {
    res.status(500).json({
      error: "Erreur serveur",
    });
  }
};
