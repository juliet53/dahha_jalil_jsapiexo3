import * as ordersRepository from "./order.repository.js";

export const getAll = () => {
  return ordersRepository.findAll();
};

export const getById = (id) => {
  return ordersRepository.findById(id);
};

export const create = (data) => {
  return ordersRepository.create(data);
};

export const update = (id, data) => {
  return ordersRepository.update(id, data);
};

export const deleteOrders = (id) => {
  return ordersRepository.deleteOrders(id);
};
