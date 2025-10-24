import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config();
const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://ashwinramarumugam:7h79Mq4EW3WZcJeQ@nmproject.yet5xzi.mongodb.net/?appName=NMPROJECT");
    
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

export default connectDB;
