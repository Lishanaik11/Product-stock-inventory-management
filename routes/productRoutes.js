const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// CREATE product
router.post("/", async (req, res) => {
  try {
    console.log("POST BODY:", req.body);   

    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    console.error("CREATE ERROR:", err);   
    res.status(500).json({ message: err.message });
  }
});

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    console.error("GET ERROR:", err);      
    res.status(500).json({ message: err.message });
  }
});

// UPDATE product
router.put("/:id", async (req, res) => {
  try {
    console.log("UPDATE ID:", req.params.id);  
    console.log("UPDATE BODY:", req.body);      

    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    console.error("UPDATE ERROR:", err);   
    res.status(500).json({ message: err.message });
  }
});

// DELETE product
router.delete("/:id", async (req, res) => {
  try {
    console.log("DELETE ID:", req.params.id);   

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    console.error("DELETE ERROR:", err);   
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
