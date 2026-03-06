import * as productRepository from "./product.repository.js";

export const getAll = () => {
  return productRepository.findAll();
};

export const getById = (id) => {
  return productRepository.findById(id);
};

export const create = (data) => {
  return productRepository.create(data);
};

export const update = (id, data) => {
  return productRepository.update(id, data);
};

export const deleteProduct = (id) => {
  return productRepository.deleteProduct(id);
};
