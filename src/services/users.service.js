const { prisma } = require("../config/db");

const getUserInfoSer = async (username) => {
  const user = await prisma.user.findUnique({
    where: { username: username },
    select: {
      username: true,
      Bio: true,
      email: true,
      DisplayName: true,
      posts: true,
    },
  });
  return user;
};
const GetOwnerProfileSer = async (id) => {
  const result = await prisma.user.findFirst({
    where: { id: id },
    select: {
      username: true,
      id: true,
      email: true,
      Avatar: true,
      Bio: true,
      DisplayName: true,
      createdAt: true,
      posts: true,
    },
  });
  return result;
};
const PatchAProfileSer = async (id, username, email, bio, DisplayName) => {
  const result = await prisma.user.update({
    where: { id: id },
    data: {
      username: username,
      email: email,
      Bio: bio,
      DisplayName: DisplayName,
    },
  });
  return result;
};
const getManyUsersSer = async () => {
  return await prisma.user.count();
};

const changePassSer = async (password, userid, oldpass, email) => {
  const result = await prisma.user.update({
    where: { id: userid, email: email },
    data: { password: password },
    select: {
      username: true,
      email: true,
      createdAt: true,
      updatedAt: true,
      Avatar: true,
      Bio: true,
      DisplayName: true,
    },
  });
  return result;
};

const getUpdateData = async (id) => {
  const result = await prisma.user.findUnique({
    where: { id: id },
    select: { id: true, username: true, password: true, email: true },
  });
  return result;
};

const deleteUserSer = async (id, email, password) => {
  const result = await prisma.user.delete({
    where: { id: id, email: email },
  });

  return result;
};

module.exports = {
  getUserInfoSer,
  GetOwnerProfileSer,
  PatchAProfileSer,
  getManyUsersSer,
  getUpdateData,
  changePassSer,
  deleteUserSer,
};
