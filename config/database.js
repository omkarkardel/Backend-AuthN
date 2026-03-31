const mongoose = require("mongoose");
require("dotenv").config();

console.log("Mongo URL:", process.env.MONGODB_URL);

exports.connect = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("DB connected successfully");
    } catch (err) {
        console.log("DB CONNECTION ISSUE");
        console.error(err);
        process.exit(1);
    }
};