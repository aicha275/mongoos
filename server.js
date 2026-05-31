const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose.connect("mongodb+srv://aicha:aicha123@cluster0.t5dbjpi.mongodb.net/backend")
.then(() => console.log("database connected"))
.catch((err) => console.log(err));

app.use("/user", require("./routes/User"));
app.use("/product",require("./routes/Product"))
app.listen(5000, () => {
  console.log("server running");
});