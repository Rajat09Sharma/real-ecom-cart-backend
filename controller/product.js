const Product = require("../model/product");


// ✅ Create new product
const createProductHandler = async (req, res) => {
  try {
    const { name, price } = req.body;

    // validation
    if (!name || !price) {
      return res.status(400).json({ message: "Name and price are required" });
    }

    // create new product
    const newProduct = new Product({ name, price });
    await newProduct.save();

    res.status(201).json({
      message: "✅ Product created successfully",
      product: newProduct,
    });
  } catch (error) {
    console.error("❌ Error creating product:", error);
    res.status(500).json({ message: "Error creating product" });
  }
};

// ✅ Get all products
const getAllProductsHandler = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({
      message: "All products fetched successfully",
      products,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Error fetching products" });
  }
};

module.exports = {
  createProductHandler,
  getAllProductsHandler,
};
