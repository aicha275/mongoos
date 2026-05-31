const express = require("express");
const userRouter = express.Router();

const User = require("../models/User");

userRouter.post("/add", async (req, res) => {
  try {
    let newUser = new User(req.body);

    let result = await newUser.save();

    res.send({
      users: result,
      msg: "one user",
    });

  } catch (error) {
    console.log(error);

    res.status(500).send("Server error");
  }
});

module.exports = userRouter;