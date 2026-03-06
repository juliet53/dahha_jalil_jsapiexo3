import dotenv from "dotenv";

dotenv.config();

const ENV = {
  PORT: process.env.PORT,
  HOST: process.env.HOST,
  USER: process.env.USER,
  PASSWORD: process.env.PASSWORD,
  DATABASE: process.env.DATABASE,
  PORT_DATABASE: process.env.PORT_DATABASE,
};
export default ENV;
