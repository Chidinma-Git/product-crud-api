
const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to read JSON request bodies
app.use(express.json());

// Import product routes
const productRoutes = require("./routes/productRoutes");

// Register product routes
app.use("/api/products", productRoutes);

// Welcome route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the Product CRUD API",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
