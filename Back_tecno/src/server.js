import express from "express";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import orderRoutes from "./routes/orders.js";
import path from "path";
import { fileURLToPath } from "url";


dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Esto sirve Back_tecno/public/images como http://localhost:4000/images/archivo.jpg
app.use("/images", express.static(path.join(__dirname, "../public/images")));


app.use((req, res, next) => {
  const origin = req.headers.origin;

  // Permite tu frontend
  if (origin === "http://localhost:5173") {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }

  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // ✅ Responder preflight aquí (sin app.options)
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});
app.use(express.json());


app.get("/health", (_, res) => res.json({ ok: true }));
app.get("/", (_, res) => res.send("API OK. Usa http://localhost:4000/health"));


app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
app.use("/images", express.static("public/images"));

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API corriendo en http://localhost:${port}`));
