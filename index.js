
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const { productRouter } = require("./routes/product");
const { cartItemRouter } = require("./routes/cartItem");

const app = express();
const PORT = 3000;

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());


app.use("/api/product", productRouter);
app.use("/api/cart", cartItemRouter);


app.listen(PORT, () => {
    console.log(`Server startd successfully on port:${PORT}`);

})