const express = require("express");
const { createUser, getAllUser } = require("../controllers/UserController");
const router = express.Router();

router.post("/create", createUser);
router.get("/allUser", getAllUser);

module.exports = router;