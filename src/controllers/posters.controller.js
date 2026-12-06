// Services :
const logger = require("../config/logger");
const {
  addPosterService,
  getPostersService,
  removePosterService,
  updatePosterService,
} = require("../services/posters.service");

const addPosterController = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    const user = req.user;
    const id = user?.id;

    if (!user || !id) {
      return res
        .status(401)
        .json({ success: false, msg: "Invalid or Expired Token" });
    }

    if (!title || !description) {
      return res.status(400).json({ success: false, msg: "Missing Data" });
    }

    const result = await addPosterService(id, title, description);

    return res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    logger.error({ error: error }, "Error In : Add posters");
    console.error(error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};
const getPostersController = async (req, res) => {
  const user = req.user;
  const id = user?.id;

  try {
    const result = await getPostersService(id);
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    logger.error({ error: error }, "Errror in Get Posters");
    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error" });
  }
};

const removePosterController = async (req, res) => {
  try {
    const PosterID = req.params.id;
    const user = req.user;

    const userID = user.id;

    await removePosterService(PosterID, userID);

    res.status(200).json({ success: true });
  } catch (error) {
    logger.error({ error: error }, "Error in Remove Poster Error");
    return res.status(500).json({
      msg: "Internal Server Error",
      success: false,
    });
  }
};
const updatePosterController = async (req, res) => {
  const posterID = req.params.id;
  const usrid = req.user.id;

  const { title, description } = req.body;

  const result = await updatePosterService(usrid, posterID, {
    title,
    description,
  });
  return res.status(200).json({ success: true });
};

module.exports = {
  addPosterController,
  getPostersController,
  removePosterController,
  updatePosterController,
};
