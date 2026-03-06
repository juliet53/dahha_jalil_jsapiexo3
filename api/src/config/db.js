import * as mariadb from "mariadb";
import ENV from "./env.js";

const host = ENV.HOST;
const user = ENV.USER;
const password = ENV.PASSWORD;
const database = ENV.DATABASE;

const connexionPool = mariadb.createPool({
  host: host,
  user: user,
  password: password,
  database: database,
  connectionLimit: 10,
});

export default connexionPool;
