
const express = require("express");
const { addToCartHandler, getCartItemsHandler, updateCartItemHandler, deleteCartItemHandler, clearCartHandler } = require("../controller/cartItem");

const router = express.Router();

router.post("/add", addToCartHandler);
router.get("/", getCartItemsHandler);
router.patch("/update/:id", updateCartItemHandler);
router.delete("/delete/:id", deleteCartItemHandler);
router.delete("/clear", clearCartHandler);


module.exports = { cartItemRouter: router }