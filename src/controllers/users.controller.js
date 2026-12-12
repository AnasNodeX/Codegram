const {
  getUserInfoSer,
  GetOwnerProfileSer,
  PatchAProfileSer,
  getManyUsersSer,
  getUpdateData,
  changePassSer,
  deleteUserSer,
} = require("../services/users.service");

const bcrypt = require("bcrypt");

const logger = require("../config/logger");

const getUserInfo = async (req, res) => {
  const username = req.params.username;

  if (!username) {
    return res.status(400).json({
      success: false,
      msg: "Unkown username",
    });
  }

  try {
    const result = await getUserInfoSer(username);
    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    logger.error(
      { error: error },
      "Internal Server Error In : getUserInfo method",
    );
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};

const GetOwnerProfile = async (req, res) => {
  try {
    const id = req.user.id;

    const result = await GetOwnerProfileSer(id);
    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    logger.error({ error: error }, "Error in GetOwnerProfile");
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};

const PatchAProfile = async (req, res) => {
  const userid = req.user.id;
  const data = req.body;
  const { username, email, Bio, DisplayName } = data;
  if (!userid) {
    return res.status(403).json({
      success: false,
      msg: "Unauthrized",
    });
  }
  if (!username || !email || !Bio || !DisplayName) {
    return res.status(400).json({
      success: false,
      msg: "Mssing Data",
    });
  }

  try {
    const result = await PatchAProfileSer(
      userid,
      username,
      email,
      Bio,
      DisplayName,
    );
    return res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    logger.error(
      { error: error },
      "Internal Server Erorr : PatchProfile method/controller",
    );
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};

const getManyUsers = async (req, res) => {
  try {
    const result = await getManyUsersSer();
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    logger.error(
      { error: error },
      "Internal Server Erorr : getManyUsers method/controller",
    );
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};

const changePass = async (req, res) => {
  try {
    const { password, oldpass, email } = req.body;

    const userid = req.user.id;

    if (!password) {
      return res.status(400).json({
        success: false,
        msg: "Mssing Data",
      });
    }
    const olddate = await getUpdateData(userid);
    const is_compare = await bcrypt.compare(oldpass, olddate.password);
    if (email === olddate.email && is_compare) {
      const hash = await bcrypt.hash(password, 12);
      const result = await changePassSer(hash, userid, oldpass, email);

      return res.status(200).json({
        success: true,
        data: result,
      });
    }
    return res.status(401).json({
      success: false,
      msg: "Wrong Data",
    });
  } catch (error) {
    logger.error(
      { error: error },
      "Internal Server Error In :changePass method/controller",
    );
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};

const DeleteUser = async (req, res) => {
  const { userid } = req.user.id;
  const { email, password } = req.body;
  try {
    const result = await deleteUserSer(userid, email, password);
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    logger.error(
      { error: error },
      "Internal Server Error In :changePass method/controller",
    );
    console.log(error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};

module.exports = {
  getUserInfo,
  GetOwnerProfile,
  PatchAProfile,
  getManyUsers,
  changePass,
  DeleteUser,
};
