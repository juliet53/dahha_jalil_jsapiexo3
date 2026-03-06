//import express from "express";
import ENV from "./config/env.js";
import app from "./app.js";

//const app = express();
const port = ENV.PORT;
console.log(port);

const serverstart = async () => {
  try {
    app.listen(port, () => console.log(`serveur ok ${port}`));
  } catch (error) {
    console.error(error.message);
  }
};
serverstart();
