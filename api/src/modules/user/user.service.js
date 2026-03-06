import * as usersRepository from "./user.repository.js";

export const getAll = () => {
  return usersRepository.findAll();
};

export const getById = (id) => {
  return usersRepository.findById(id);
};

export const create = (data) => {
  return usersRepository.create(data);
};

export const update = (id, data) => {
  return usersRepository.update(id, data);
};

export const deleteUser = (id) => {
  return usersRepository.deleteUser(id);
};
