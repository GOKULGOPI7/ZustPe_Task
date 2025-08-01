const User = require("../models/userModel");
const axios = require("axios");

exports.addUser = async (req, res) => {
  const { name, mobile, dob } = req.body;

  try {
    const response = await axios.post("http://localhost:5000/api/calculate-age", { dob });
    const age = response.data.age;

    const newUser = new User({ name, mobile, dob, age });
    await newUser.save();

    const allUsers = await User.find();
    res.json(allUsers);
  } catch (err) {
    res.status(500).json({ message: "Error processing user", error: err.message });
  }
};
exports.updateUser = async (req, res) => {
  const { name, mobile, dob } = req.body;
  const axios = require("axios");

  const response = await axios.post("http://localhost:5000/api/calculate-age", { dob });
  const age = response.data.age;

  await User.findByIdAndUpdate(req.params.id, { name, mobile, dob, age }, { new: true });

  const allUsers = await User.find();
  res.json(allUsers);
};


exports.getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  const allUsers = await User.find();
  res.json(allUsers);
};
