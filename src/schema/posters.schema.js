const { z } = require("zod");

const AddPosterSchema = z.object({
  title: z
    .string()
    .min(1, { error: "Title Must be Between 1 And 20" })
    .max(20, { error: "Title Must be Between 1 And 20" }),
  description: z
    .string()
    .min(1, { error: "Description Must be Between 1 And 100" })
    .max(100, { error: "Description Must be Between 1 And 100" }),
});

const UpdatePosterSchema = z.object({
  title: z
    .string()
    .min(1, { error: "Title Must be Between 1 And 20" })
    .max(20, { error: "Title Must be Between 1 And 20" }),
  description: z
    .string()
    .min(1, { error: "Description Must be Between 1 And 100" })
    .max(100, { error: "Description Must be Between 1 And 100" }),
});

module.exports = { AddPosterSchema, UpdatePosterSchema };
