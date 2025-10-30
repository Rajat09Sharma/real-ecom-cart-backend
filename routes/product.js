
const express = require("express");
const { createProductHandler, getAllProductsHandler } = require("../controller/product");

const router = express.Router();

router.post("/", createProductHandler);
router.get("/", getAllProductsHandler);

module.exports = { productRouter: router }