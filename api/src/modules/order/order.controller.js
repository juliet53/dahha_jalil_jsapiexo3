import * as orderService from "./order.service.js";

export const getAllOrders = async (req, res, next) => {
  try {
    const orders = await orderService.getAll();
    res.status(200).json(orders);
  } catch (err) {
    next(err);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const orderId = parseInt(req.params.id, 10);
    console.log("ID reçu :", orderId);
    const order = await orderService.getById(orderId);
    if (!order) {
      const error = new Error("Commande introuvable");
      error.statusCode = 404;
      return next(error);
    }
    res.status(200).json(order);
  } catch (err) {
    next(err);
  }
};

export const createOrder = async (req, res, next) => {
  try {
    const newOrder = await orderService.create(req.body);

    if (!newOrder) {
      const error = new Error("Erreur création commande");
      error.statusCode = 400;
      return next(error);
    }

    res.status(201).json(newOrder);
  } catch (err) {
    next(err);
  }
};

export const updateOrder = async (req, res, next) => {
  try {
    const orderId = parseInt(req.params.id, 10);

    const updatedOrder = await orderService.update(orderId, req.body);

    if (!updatedOrder) {
      const error = new Error("Commande introuvable");
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json(updatedOrder);
  } catch (err) {
    next(err);
  }
};

export const deleteOrder = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const deleted = await orderService.deleteOrders(id);

    if (!deleted) {
      const error = new Error("Commande introuvable");
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({ message: "Commande supprimé" });
  } catch (err) {
    next(err);
  }
};
