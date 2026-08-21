import express from "express";
import cors from "cors";
import incidentRoutes from "./routes/incidentRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.json({
        message: "SafeCampus API is running"
    });
});

app.use("/api/incidents",incidentRoutes);

app.listen(3000, () => {
    console.log("SafeCampus API ")
});




