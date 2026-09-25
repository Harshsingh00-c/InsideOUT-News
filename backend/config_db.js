
import mongoose from "mongoose";

const connectDB = async () => {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
        console.warn("MONGO_URI is not set. Running without MongoDB connection.");
        return false;
    }

    try {
        await mongoose.connect(mongoUri);
        console.log("MongoDB connected");
        return true;
    } catch (err) {
        console.error("MongoDB connection failed:", err.message);
        return false;
    }
};

export default connectDB;
