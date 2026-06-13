import mongoose from "mongoose";
import {DB_URI} from "../Config/config.service.js";

const connectDB = async ()=>{
    try {

        await mongoose.connect(DB_URI, {
            serverSelectionTimeoutMS : 3000
        });
        console.log("Connected to Database successfully")
    } catch (error) {
        console.log("Failed to connect with DataBase", error);
    }
}

export default connectDB;