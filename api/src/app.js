import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";
import productRoutes from "./modules/product/product.routes.js";
import orderRoutes from "./modules/order/order.routes.js";
import userRoutes from "./modules/user/user.routes.js";
import ratingRoutes from "./modules/rating/rating.routes.js";
import apikeyRoutes from "./modules/apikey/apikey.routes.js";
import limiter from "./core/utils/rateLimit.js";
import { authapi } from "./core/middlewares/validapikey.js";
import { error } from "./core/middlewares/error.js";

const app = express();

app.use(limiter);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API OK");
});
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/apikey", apikeyRoutes);
app.use("/api/products", authapi, productRoutes);
app.use("/api/orders", authapi, orderRoutes);
app.use("/api/users", authapi, userRoutes);
app.use("/api/ratings", authapi, ratingRoutes);

app.use(error);

export default app;
