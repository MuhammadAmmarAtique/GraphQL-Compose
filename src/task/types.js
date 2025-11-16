// src/task/types.js
// Create a TypeComposer from the Mongoose model and add a custom field & resolver.
import mongoose from "mongoose";
import { composeWithMongoose } from "graphql-compose-mongoose";
import { TaskModelParams } from "./schema.js";

// Create Mongoose model
export const TaskModel = mongoose.model(
  TaskModelParams.modelName,
  TaskModelParams.schema
);

const customizationOptions = {};
export const TaskTC = composeWithMongoose(TaskModel, customizationOptions);

// Add custom field
TaskTC.addFields({
  isOverdue: {
    type: "Boolean",
    resolve: (source) => {
      if (!source.dueDate) return false;
      return new Date(source.dueDate) < new Date();
    },
  },
});

// Add custom resolver
TaskTC.addResolver({
  name: "markDone",
  kind: "mutation",
  type: TaskTC,
  args: { id: "MongoID!" },
  resolve: async ({ args }) => {
    return TaskModel.findByIdAndUpdate(
      args.id,
      { status: "DONE" },
      { new: true }
    );
  },
});
