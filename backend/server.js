import express from "express";
import cors from "cors";
import foodRoutes from "./routes/food.js";

const app = express();

app.use(cors());
// make the app read from json
app.use(express.json());

app.use("/api/food", foodRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
