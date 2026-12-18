
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const customerRoutes = require("./Routes/CustomerRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Customer Routes
app.use("/api/customers", customerRoutes);

// Test Route
app.get("/", (req, res) => {
    res.send("Smart CRM Backend is Running!");
});

// Server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Database Error:", error.message);
    });
