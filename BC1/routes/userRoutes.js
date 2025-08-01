const express = require("express");
const router = express.Router();
const {
  addUser,
  getUsers,
  deleteUser,
  updateUser, // ✅ Make sure this is included
} = require("../controllers/userController");

router.post("/user", addUser);
router.get("/user", getUsers);
router.delete("/user/:id", deleteUser);
router.put("/user/:id", updateUser); // ✅ No more error now

module.exports = router;
