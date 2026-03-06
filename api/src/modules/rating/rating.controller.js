import * as ratingService from "./rating.service.js";

export const getAllRatings = async (req, res, next) => {
  try {
    const ratings = await ratingService.getAll();
    res.status(200).json(ratings);
  } catch (err) {
    next(err);
  }
};

export const getRatingById = async (req, res, next) => {
  try {
    const ratingId = parseInt(req.params.id, 10);
    const rating = await ratingService.getById(ratingId);
    if (!rating) {
      const error = new Error("Note introuvable");
      error.statusCode = 404;
      return next(error);
    }
    res.status(200).json(rating);
  } catch (err) {
    next(err);
  }
};

export const createRating = async (req, res, next) => {
  try {
    const newRating = await ratingService.create(req.body);

    if (!newRating) {
      const error = new Error("Erreur création note");
      error.statusCode = 400;
      return next(error);
    }

    res.status(201).json(newRating);
  } catch (err) {
    next(err);
  }
};

export const updateRating = async (req, res, next) => {
  try {
    const ratingId = parseInt(req.params.id, 10);

    const updatedRating = await ratingService.update(ratingId, req.body);

    if (!updatedRating) {
      const error = new Error("Note introuvable");
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json(updatedRating);
  } catch (err) {
    next(err);
  }
};

export const deleteRating = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const deleted = await ratingService.deleteRating(id);

    if (!deleted) {
      const error = new Error("Note introuvable");
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({ message: "Note supprimé" });
  } catch (err) {
    next(err);
  }
};
