const express = require("express");

const { postersLimiter } = require("../middlewares/ratelimit.middleware");

// Controllers:

const {
  addPosterController,
  getPostersController,
  removePosterController,
  updatePosterController,
} = require("../controllers/posters.controller");
const authToken = require("../middlewares/auth.middleware");
const Validator = require("../middlewares/Validators.middleware");
const {
  AddPosterSchema,
  UpdatePosterSchema,
} = require("../schema/posters.schema");

const posters = express.Router();

posters.use(postersLimiter);
posters.use(authToken);

posters.post("/add-poster", Validator(AddPosterSchema), addPosterController);
posters.delete("/remove-poster/:id", removePosterController);
posters.put(
  "/update-poster/:id",
  Validator(UpdatePosterSchema),
  updatePosterController,
);
posters.get("/get-posters", getPostersController);

module.exports = posters;
