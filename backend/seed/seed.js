// Adds the starter products and the admin account.
// Safe to run again: it never deletes or overwrites anything.
import "dotenv/config";
import { readFile } from "node:fs/promises";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Product from "../models/Product.js";
import User from "../models/User.js";

const seedProducts = async () => {
    if (await Product.countDocuments()) {
        console.log("Products already exist, skipped");
        return;
    }
    const file = new URL("./products.json", import.meta.url);
    const products = JSON.parse(await readFile(file, "utf8"));
    // The API shows newest first, so reverse to keep the file's order.
    await Product.insertMany(products.reverse());
    console.log(`Added ${products.length} products`);
};

const seedAdmin = async () => {
    const { ADMIN_USERNAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
        console.log("ADMIN_EMAIL or ADMIN_PASSWORD is empty, no admin added");
        return;
    }
    if (await User.exists({ email: ADMIN_EMAIL.trim().toLowerCase() })) {
        console.log("Admin email is already registered, skipped");
        return;
    }
    await User.create({
        username: ADMIN_USERNAME || "admin",
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        isAdmin: true,
    });
    console.log(`Added admin: ${ADMIN_EMAIL}`);
};

try {
    await connectDB(process.env.MONGO_URI);
    await seedProducts();
    await seedAdmin();
} catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
} finally {
    await mongoose.disconnect();
}
