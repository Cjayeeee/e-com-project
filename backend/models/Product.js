import mongoose from "mongoose";
import { toJSON } from "./toJSON.js";

const productSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
            maxlength: [150, "Title must be 150 characters or less"],
        },
        // Stored as a number so it can be added and compared.
        // The frontend adds the commas when it shows the price.
        price: {
            type: Number,
            required: [true, "Price is required"],
            min: [0, "Price cannot be negative"],
        },
        description: {
            type: String,
            required: [true, "Description is required"],
            trim: true,
        },
        category: {
            type: String,
            required: [true, "Category is required"],
            trim: true,
        },
        image: {
            type: String,
            required: [true, "Image URL is required"],
            trim: true,
            match: [/^https?:\/\/\S+$/i, "Image must be a valid URL"],
        },
    },
    { timestamps: true, toJSON }
);

export default mongoose.model("Product", productSchema);
