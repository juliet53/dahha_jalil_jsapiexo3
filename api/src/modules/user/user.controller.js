import * as userService from "./user.service.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAll();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const userId = parseInt(req.params.id, 10);
    const user = await userService.getById(userId);
    if (!user) {
      return res.status(404).json({ error: "Utilisateur introuvable" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const createUser = async (req, res) => {
  try {
    const newUser = await userService.create(req.body);

    if (!newUser) {
      return res.status(400).json({ error: "Erreur création utilisateur" });
    }

    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const userId = parseInt(req.params.id, 10);

    const updatedUser = await userService.update(userId, req.body);

    if (!updatedUser) {
      return res.status(404).json({ error: "Utilisateur introuvable" });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const deleteUser = async (req, res) => {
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
