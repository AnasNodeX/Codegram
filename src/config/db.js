const { PrismaClient } = require("@prisma/client");
const logger = require("./logger");

const prisma = new PrismaClient();

const connectDB = async () => {
  try {
    await prisma.$connect();
    logger.info("SQLite Connected Successfully");
  } catch (error) {
    logger.error({ err: error }, "Error While Connecting To SQLite");
    process.exit(1);
  }
};

const disconnect = async () => {
  await prisma.$disconnect();
};

module.exports = { prisma, disconnect, connectDB };
