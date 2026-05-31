const express = require("express");
const productRouter = express.Router();

const Product = require("../models/User");

productRouter.post("/add", async (req, res) => {
  try {
    let newUser = new User(req.body);

    let result = await newProduct.save();

    res.send({
      products: result,
      msg: "one user",
    });

  } catch (error) {
    console.log(error);

    res.status(500).send("Server error");
  }
});

module.exports = productRouter;