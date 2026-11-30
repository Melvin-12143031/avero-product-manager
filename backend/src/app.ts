import express from "express";
import productRoutes from "./routes/productRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

app.use(express.json());

app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("Hello from AVÉRO!");
});

// Error handling middleware — keep last
app.use(errorMiddleware);

export default app;
