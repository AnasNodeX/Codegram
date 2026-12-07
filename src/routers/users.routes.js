const express = require("express");
const { limiter } = require("../middlewares/ratelimit.middleware");
const authToken = require("../middlewares/auth.middleware");
const {
  getUserInfo,
  GetOwnerProfile,
  PatchAProfile,
} = require("../controllers/users.controller");

const user = express.Router();

user.use(limiter);
user.use(authToken);

user.get("/:username", getUserInfo);
user.get("/me", GetOwnerProfile);
user.patch("/me", PatchAProfile);

module.exports = user;
