import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET is missing. Add it to backend/.env");
    process.exit(1);
}

try {
    // Connect to the database first, so the API never runs without it.
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
} catch (error) {
    console.error("Could not start the server:", error.message);
    process.exit(1);
}
