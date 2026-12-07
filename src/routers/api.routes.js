const express = require("express");
// Define Router
const api = express.Router();
// Routers
const authRouter = require("./auth.routes");
const PostersRouter = require("./posters.routes");
const user = require("./users.routes");

api.use("/auth", authRouter);
api.use("/posters", PostersRouter);
api.use("/users", user);
module.exports = api;
