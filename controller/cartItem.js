
const CartItem = require("../model/cartItem");


// ✅ Add an item to cart
const addToCartHandler = async (req, res) => {
    try {
        const { id, name, price, quantity = 1 } = req.body;
        // console.log(req.body);

        // Check if item already exists
        let existingItem = await CartItem.findOne({ productId: id });

        if (existingItem) {
            existingItem.quantity += quantity;
            await existingItem.save();
            return res.status(200).json({ message: "Item quantity updated", item: existingItem });
        }

        const newItem = new CartItem({ productId: id, name, price, quantity });
        await newItem.save();
        res.status(201).json({ message: "Item added to cart", item: newItem });
    } catch (error) {
        console.error("Add to cart error:", error);
        res.status(500).json({ message: "Error adding item to cart" });
    }
};

// ✅ Get all cart items
const getCartItemsHandler = async (req, res) => {
    try {
        const items = await CartItem.find();
        const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        res.status(200).json({ message: "Cart items fetched", items, total });
    } catch (error) {
        console.error("Get cart error:", error);
        res.status(500).json({ message: "Error fetching cart items" });
    }
};

// ✅ Update quantity (+1 or -1)
const updateCartItemHandler = async (req, res) => {
    try {
        const { id } = req.params;
        const { amt } = req.body; // amt: +1 or -1

        const item = await CartItem.findOne({ productId: id });
        if (!item) return res.status(404).json({ message: "Item not found" });

        item.quantity += amt;
        if (item.quantity <= 0) {
            await item.deleteOne();
            return res.status(200).json({ message: "Item removed (quantity 0)" });
        }

        await item.save();
        res.status(200).json({ message: "Quantity updated", item });
    } catch (error) {
        console.error("Update cart error:", error);
        res.status(500).json({ message: "Error updating cart item" });
    }
};

// ✅ Delete single cart item
const deleteCartItemHandler = async (req, res) => {
    try {
        const { id } = req.params;
        await CartItem.findByIdAndDelete(id);
        res.status(200).json({ message: "Item deleted" });
    } catch (error) {
        console.error("Delete cart error:", error);
        res.status(500).json({ message: "Error deleting cart item" });
    }
};

// ✅ Clear all cart items
const clearCartHandler = async (req, res) => {
    try {
        await CartItem.deleteMany({});
        res.status(200).json({ message: "All cart items cleared" });
    } catch (error) {
        console.error("Clear cart error:", error);
        res.status(500).json({ message: "Error clearing cart" });
    }
};

module.exports = {
    addToCartHandler,
    getCartItemsHandler,
    updateCartItemHandler,
    deleteCartItemHandler,
    clearCartHandler
}
