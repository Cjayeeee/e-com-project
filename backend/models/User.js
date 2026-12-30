import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { toJSON } from "./toJSON.js";

const cartItemSchema = new mongoose.Schema(
    {
        // Only the product's id is saved. populate() loads the rest, so the
        // cart always shows the current price.
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },
        quantity: { type: Number, default: 1, min: 1, max: 99 },
    },
    { _id: false }
);

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, "Username is required"],
            trim: true,
            minlength: [3, "Username must be at least 3 characters"],
            maxlength: [30, "Username must be 30 characters or less"],
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email"],
        },
        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [8, "Password must be at least 8 characters"],
            // Left out of every query unless we ask for it with "+password".
            select: false,
        },
        isAdmin: { type: Boolean, default: false },
        cart: [cartItemSchema],
    },
    { timestamps: true, toJSON }
);

// Hash the password before saving, but only when it has changed.
// Without this check, saving the user again would hash the hash.
userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.checkPassword = function (plainPassword) {
    return bcrypt.compare(plainPassword, this.password);
};

// Load the full products for the cart, and drop any that were deleted.
userSchema.methods.loadCart = async function () {
    await this.populate("cart.product");
    this.cart = this.cart.filter((item) => item.product);
    return this;
};

export default mongoose.model("User", userSchema);
