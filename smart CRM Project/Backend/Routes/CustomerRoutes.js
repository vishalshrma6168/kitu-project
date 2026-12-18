const express = require("express");
const router = express.Router();

const Customer = require("../models/Customer");

//GET all customers
router.get("/", async (req,res) => {
    try {
        const customer = await Customer.find();
        res.json(customer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
    });

    //Add customer
    router.post("/",async (req, res) => {
        try{
            const customer = new Customer(req.body);
            const savedCustomer = await customer.save();

            res.status(201).json(savedCustomer);
            } catch (error) {
                res.status(400).json({ message: error.message });
            }
        });
module.exports = router;