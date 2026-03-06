import * as userService from "./user.service.js";

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAll();
    res.status(200).json(users);
  } catch (err) {
    next(err);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const userId = parseInt(req.params.id, 10);
    const user = await userService.getById(userId);
    if (!user) {
      const error = new Error("Utilisateur introuvable");
      error.statusCode = 404;
      return next(error);
    }
    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const newUser = await userService.create(req.body);

    if (!newUser) {
      const error = new Error("Erreur création utilisateur");
      error.statusCode = 400;
      return next(error);
    }

    res.status(201).json(newUser);
  } catch (err) {
    next(err);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const userId = parseInt(req.params.id, 10);

    const updatedUser = await userService.update(userId, req.body);

    if (!updatedUser) {
      const error = new Error("Utilisateur introuvable");
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json(updatedUser);
  } catch (err) {
    next(err);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const deleted = await userService.deleteUser(id);

    if (!deleted) {
      return res.status(404).json({ error: "Utilisateur introuvable" });
    }

    res.status(200).json({ message: "Utilisateur supprimé" });
  } catch (error) {
    if (error.errno === 1451) {
      return res.status(400).json({
        error:
          "Impossible de supprimer cet utilisateur car il possède des commandes",
      });
    }
    res.status(500).json({ error: "Erreur serveur" });
  }
};
