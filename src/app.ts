import express from "express";
import orderRoutes from "./routes/order.routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "Courier Integration Service is running."
    });
});

app.use("/api/v1", orderRoutes);

app.use(errorHandler);

export default app;