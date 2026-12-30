import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { httpError } from "./httpError.js";

// Checks the token and puts the logged-in user on req.user.
export const protect = async (req, res, next) => {
    const [type, token] = (req.headers.authorization || "").split(" ");
    if (type !== "Bearer" || !token) {
        throw httpError(401, "Please sign in first");
    }

    let payload;
    try {
        payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
        throw httpError(401, "Your session has expired. Please sign in again");
    }

    // Read the user from the database each time, so a deleted user or a
    // removed admin loses access straight away.
    const user = await User.findById(payload.id);
    if (!user) throw httpError(401, "This account no longer exists");

    req.user = user;
    next();
};

// Use after protect.
export const adminOnly = (req, res, next) => {
    if (!req.user.isAdmin) throw httpError(403, "Only admins can do this");
    next();
};
