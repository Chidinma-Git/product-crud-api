
// In-memory storage for products
let products = [];

// Create a product
const createProduct = (req, res) => {
  const { name, price, description } = req.body;

  // Validate product name
  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({
      message: "Product name is required",
    });
  }

  // Validate product price
  if (
    price === undefined ||
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price <= 0
  ) {
    return res.status(400).json({
      message: "Product price must be a positive number",
    });
  }

  // Validate product description
  if (!description || typeof description !== "string" || !description.trim()) {
    return res.status(400).json({
      message: "Product description is required",
    });
  }

  const newProduct = {
    id: Date.now().toString(),
    name: name.trim(),
    price,
    description: description.trim(),
  };

  products.push(newProduct);

  res.status(201).json({
    message: "Product created successfully",
    product: newProduct,
  });
};


// Get all products
const getAllProducts = (req, res) => {
  res.status(200).json({
    products,
  });
};

// Get a product by ID
const getProductById = (req, res) => {
  const product = products.find(
    (item) => item.id === req.params.id
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.status(200).json({
    product,
  });
};

// Update a product
const updateProduct = (req, res) => {
  const product = products.find(
    (item) => item.id === req.params.id
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  const { name, price, description } = req.body;
 // Validate name if provided
  if (
    name !== undefined &&
    (typeof name !== "string" || !name.trim())
  ) {
    return res.status(400).json({
      message: "Product name must be a non-empty string",
    });
  }

  // Validate price if provided
  if (
    price !== undefined &&
    (typeof price !== "number" ||
      !Number.isFinite(price) ||
      price <= 0)
  ) {
    return res.status(400).json({
      message: "Product price must be a positive number",
    });
  }

  // Validate description if provided
  if (
    description !== undefined &&
    (typeof description !== "string" || !description.trim())
  ) {
    return res.status(400).json({
      message: "Product description must be a non-empty string",
    });
  }

  // Update only supplied fields
  if (name !== undefined) product.name = name.trim();
  if (price !== undefined) product.price = price;
  if (description !== undefined) {
    product.description = description.trim();
  }

  res.status(200).json({
    message: "Product updated successfully",
    product,
  });
};

// Delete a product
const deleteProduct = (req, res) => {
  const productIndex = products.findIndex(
    (item) => item.id === req.params.id
  );

  if (productIndex === -1) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  const deletedProduct = products.splice(productIndex, 1)[0];

  res.status(200).json({
    message: "Product deleted successfully",
    product: deletedProduct,
  });
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
