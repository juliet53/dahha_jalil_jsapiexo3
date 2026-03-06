import * as orderService from "./order.service.js";

export const getAllOrders = async (req, res) => {
  try {
    const orders = await orderService.getAll();
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const orderId = parseInt(req.params.id, 10);
    console.log("ID reçu :", orderId);
    const order = await orderService.getById(orderId);
    if (!order) {
      console.log(order);
      return res.status(404).json({ error: "Commande introuvable" });
    }
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const createOrder = async (req, res) => {
  try {
    const newOrder = await orderService.create(req.body);

    if (!newOrder) {
      return res.status(400).json({ error: "Erreur création commande" });
    }

    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const updateOrder = async (req, res) => {
  try {
    const orderId = parseInt(req.params.id, 10);

    const updatedOrder = await orderService.update(orderId, req.body);

    if (!updatedOrder) {
      return res.status(404).json({ error: "Commande introuvable" });
    }

    res.status(200).json(updatedOrder);
  } catch (error) {
    console.error("ERREUR UPDATE:", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const deleted = await orderService.deleteOrders(id);

    if (!deleted) {
      return res.status(404).json({ error: "Commande introuvable" });
    }

    res.status(200).json({ message: "Commande supprimé" });
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};
