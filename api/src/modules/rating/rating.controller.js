import * as ratingService from "./rating.service.js";

export const getAllRatings = async (req, res) => {
  try {
    const ratings = await ratingService.getAll();
    res.status(200).json(ratings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getRatingById = async (req, res) => {
  try {
    const ratingId = parseInt(req.params.id, 10);
    const rating = await ratingService.getById(ratingId);
    if (!rating) {
      return res.status(404).json({ error: "Note introuvable" });
    }
    res.status(200).json(rating);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const createRating = async (req, res) => {
  try {
    const newRating = await ratingService.create(req.body);

    if (!newRating) {
      return res.status(400).json({ error: "Erreur création note" });
    }

    res.status(201).json(newRating);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const updateRating = async (req, res) => {
  try {
    const ratingId = parseInt(req.params.id, 10);

    const updatedRating = await ratingService.update(ratingId, req.body);

    if (!updatedRating) {
      return res.status(404).json({ error: "Note introuvable" });
    }

    res.status(200).json(updatedRating);
  } catch (error) {
    console.error("ERREUR UPDATE:", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const deleteRating = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const deleted = await ratingService.deleteRating(id);

    if (!deleted) {
      return res.status(404).json({ error: "Note introuvable" });
    }

    res.status(200).json({ message: "Note supprimé" });
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};
