import * as orderService from "./apikey.service.js";

export const createApiKey = async (req, res, next) => {
  try {
    const newApi = await orderService.create(req.body);

    if (!newApi) {
      const error = new Error("Erreur création api key");
      error.statusCode = 400;
      return next(error);
    }

    res.status(201).json(newApi);
  } catch (err) {
    next(err);
  }
};
