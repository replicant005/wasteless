import express from "express";
import { readFileSync } from "fs";

const router = express.Router();
const foodData = JSON.parse(
  readFileSync(new URL("../food.json", import.meta.url))
);

router.get("/", (req, res) => {
  res.json(foodData);
});

export default router;
