import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import hazardRouter from "./controllers/hazardController.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/hazards",hazardRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
