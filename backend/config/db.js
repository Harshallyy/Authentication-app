const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(
  "mongodb+srv://harshal09kota_db_user:CDqh1tPJdmJyBOqO@cluster0.dlrvbjc.mongodb.net/authapp"
);

        console.log("MongoDB connected");
    } catch (error) {
        console.error("DB connection failed");
        process.exit(1);
    }
};

module.exports = connectDB;
