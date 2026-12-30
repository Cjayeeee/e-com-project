import Product from "../models/Product.js";
import User from "../models/User.js";
import { httpError } from "../middleware/httpError.js";

const findItem = (user, productId) =>
    user.cart.find((item) => item.product.toString() === productId);

const sendCart = async (user, res) => {
    await user.loadCart();
    res.json(user.cart);
};

// GET /api/cart
export const getCart = (req, res) => sendCart(req.user, res);

// POST /api/cart  { productId }
export const addToCart = async (req, res) => {
    const product = await Product.findById(req.body?.productId);
    if (!product) throw httpError(404, "Product not found");

    // Add the product only if it isn't in the cart yet. The check and the
    // push happen in one step, so two fast clicks can't add it twice.
    const added = await User.updateOne(
        { _id: req.user._id, "cart.product": { $ne: product._id } },
        { $push: { cart: { product: product._id, quantity: 1 } } }
    );

    const user = await User.findById(req.user._id);
    if (added.modifiedCount === 0) {
        findItem(user, product.id).quantity += 1;
        await user.save();
    }
    await sendCart(user, res);
};

// PATCH /api/cart/:productId  { quantity }
export const updateCartItem = async (req, res) => {
    const item = findItem(req.user, req.params.productId);
    if (!item) throw httpError(404, "This product is not in your cart");

    const quantity = req.body?.quantity;
    if (!Number.isInteger(quantity)) {
        throw httpError(400, "Quantity must be a whole number");
    }

    item.quantity = quantity;
    await req.user.save();
    await sendCart(req.user, res);
};

// DELETE /api/cart/:productId
export const removeCartItem = async (req, res) => {
    req.user.cart = req.user.cart.filter(
        (item) => item.product.toString() !== req.params.productId
    );
    await req.user.save();
    await sendCart(req.user, res);
};
