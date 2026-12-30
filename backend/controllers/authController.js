import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { httpError } from "../middleware/httpError.js";

const createToken = (user) =>
    jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });

// POST /api/auth/register
export const register = async (req, res) => {
    // Pick the fields by name. If we passed req.body straight in, anyone
    // could send isAdmin: true and become an admin.
    const { username, email, password } = req.body ?? {};
    const user = await User.create({ username, email, password });
    res.status(201).json({ token: createToken(user), user });
};

// POST /api/auth/login
export const login = async (req, res) => {
    const { email, password } = req.body ?? {};
    // Accept text only. An object like {"$ne": null} would change the query.
    if (typeof email !== "string" || typeof password !== "string") {
        throw httpError(400, "Email and password are required");
    }

    const user = await User.findOne({ email }).select("+password");
    // Same message for both cases, so nobody can find out which emails exist.
    if (!user || !(await user.checkPassword(password))) {
        throw httpError(401, "Wrong email or password");
    }

    await user.loadCart();
    res.json({ token: createToken(user), user });
};

// GET /api/auth/me
export const getMe = async (req, res) => {
    await req.user.loadCart();
    res.json(req.user);
};
