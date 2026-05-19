const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/userdb")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Schema
const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String
});

// Model
const User = mongoose.model("users", userSchema);




// GET
app.get("/users", async (req, res) => {
  const users = await User.find();
  res.send(users);
});

// POST
app.post("/users", async (req, res) => {
  const user = new User(req.body);
  const result = await user.save();
  res.send(result);
});

// DELETE
app.delete("/users/:id", async (req, res) => {
  const result = await User.deleteOne({ _id: req.params.id });
  res.send(result);
});

// UPDATE
app.put("/users/:id", async (req, res) => {
  const result = await User.updateOne(
    { _id: req.params.id },
    { $set: req.body }
  );
  res.send(result);
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});