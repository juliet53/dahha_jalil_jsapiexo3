import * as apikeyRepository from "./apikey.repository.js";

export const create = (data) => {
  return apikeyRepository.create(data);
};
