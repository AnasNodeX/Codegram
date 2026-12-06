const { prisma } = require("../config/db");
const { Prisma } = require("@prisma/client");

const addPosterService = async (userid, title, description) => {
  const data = await prisma.post.create({
    data: {
      userId: userid,
      title: title,
      description: description,
    },
  });

  return data;
};
const getPostersService = async (userID) => {
  const posters = await prisma.post.findMany({
    where: { userId: userID },
  });

  return posters;
};
const removePosterService = async (id, userid) => {
  const result = await prisma.post.delete({
    where: { userId: userid, id: id },
  });

  return result;
};
const updatePosterService = async (userid, posterid, data) => {
  const { title, description } = data;

  const result = await prisma.post.update({
    where: { id: posterid, userId: userid },
    data: { title: title, description: description },
  });

  return result;
};

module.exports = {
  addPosterService,
  getPostersService,
  removePosterService,
  updatePosterService,
};
