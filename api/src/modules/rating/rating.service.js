import * as ratingRepository from "./rating.repository.js";

export const getAll = () => {
  return ratingRepository.findAll();
};

export const getById = (id) => {
  return ratingRepository.findById(id);
};

export const create = (data) => {
  return ratingRepository.create(data);
};

export const update = (id, data) => {
  return ratingRepository.update(id, data);
};

export const deleteRating = (id) => {
  return ratingRepository.deleteRating(id);
};
