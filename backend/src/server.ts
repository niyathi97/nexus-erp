import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes";
import customerRoutes from "./routes/customer.routes";
import stockRoutes from "./routes/stock.routes";
import challanRoutes from "./routes/challan.routes";
import productRoutes from "./routes/product.routes";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 5000;;

// ================================
// Global Middleware
// ================================

app.use(cors());
app.use(express.json());

// ================================
// Authentication Routes
// ================================

app.use("/api/auth", authRoutes);

// ================================
// Customer CRM Routes
// ================================

app.use("/api/customers", customerRoutes);

// ================================
// Product Routes
// ================================

app.use("/api/products", productRoutes);

// ================================
// Stock & Inventory Routes
// ================================

app.use("/api/stock", stockRoutes);

// ================================
// Sales Challan Routes
// ================================

app.use("/api/challans", challanRoutes);

// ================================
// Health Check
// ================================

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "NEXUS ERP API is running",
  });
});

// ================================
// Start Server
// ================================

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(
    `NEXUS ERP API running on http://0.0.0.0:${PORT}`
  );
});