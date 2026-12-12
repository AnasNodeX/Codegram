const express = require("express");
const { limiter } = require("../middlewares/ratelimit.middleware");
const authToken = require("../middlewares/auth.middleware");
const {
  getUserInfo,
  GetOwnerProfile,
  PatchAProfile,
  getManyUsers,
  changePass,
  DeleteUser,
} = require("../controllers/users.controller");

const user = express.Router();

user.use(limiter);
user.use(authToken);

user.get("/getuser/:username", getUserInfo);
user.get("/me", GetOwnerProfile);
user.put("/me", PatchAProfile);
user.get("/all", getManyUsers);
user.patch("/password", changePass);
user.delete("/", DeleteUser);
module.exports = user;
