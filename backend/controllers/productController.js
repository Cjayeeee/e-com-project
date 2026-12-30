import Product from "../models/Product.js";
import { httpError } from "../middleware/httpError.js";

const pickFields = ({ title, price, description, category, image } = {}) => ({
    title,
    price,
    description,
    category,
    image,
});

// GET /api/products?page=1&limit=6
export const getProducts = async (req, res) => {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 6, 1), 50);

    const [products, total] = await Promise.all([
        Product.find()
            // Newest first. _id keeps the order fixed when dates are equal.
            .sort({ createdAt: -1, _id: -1 })
            .skip((page - 1) * limit)
            .limit(limit),
        Product.countDocuments(),
    ]);

    res.json({ products, page, total, hasMore: page * limit < total });
};

// GET /api/products/:id
export const getProduct = async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (!product) throw httpError(404, "Product not found");
    res.json(product);
};

// POST /api/products (admin)
export const createProduct = async (req, res) => {
    const product = await Product.create(pickFields(req.body));
    res.status(201).json(product);
};

// PATCH /api/products/:id (admin)
export const updateProduct = async (req, res) => {
    const product = await Product.findByIdAndUpdate(
        req.params.id,
        pickFields(req.body), // fields that were not sent stay the same
        { returnDocument: "after", runValidators: true }
    );
    if (!product) throw httpError(404, "Product not found");
    res.json(product);
};

// DELETE /api/products/:id (admin)
export const deleteProduct = async (req, res) => {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) throw httpError(404, "Product not found");
    res.status(204).end();
};
