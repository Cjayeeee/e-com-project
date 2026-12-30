import mongoose from "mongoose";

export const connectDB = async (uri) => {
    if (!uri) throw new Error("MONGO_URI is missing. Add it to backend/.env");
    await mongoose.connect(uri);
    console.log(`MongoDB connected: ${mongoose.connection.name}`);
};
