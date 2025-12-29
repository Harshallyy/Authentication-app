const express = require("express");
const authRoutes = require("./routes/auth");
const connectDB = require("./config/db");
const cors = require("cors");

const app = express();
connectDB();


app.use(express.json());
app.use(cors());

app.use("/api", authRoutes);


app.listen(5000, () => {
    console.log("Server running on port 5000");
});
