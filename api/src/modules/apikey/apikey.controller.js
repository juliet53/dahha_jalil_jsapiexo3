import * as orderService from "./apikey.service.js";

export const createApiKey = async (req, res) => {
  try {
    const newApi = await orderService.create(req.body);

    if (!newApi) {
      return res.status(400).json({ error: "Erreur création api key" });
    }

    res.status(201).json(newApi);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};
