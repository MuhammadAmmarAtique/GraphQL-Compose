// src/task/schema.js
// Simple Mongoose schema for Task:
import mongoose from "mongoose";

const { Schema } = mongoose;

const TaskSchema = new Schema({
  title: { type: String, required: true },
  status: { type: String, enum: ["PENDING", "DONE"], default: "PENDING" },
  dueDate: { type: Date },
});

export const TaskModelParams = {
  modelName: "Task",
  collectionName: "tasks",
  schema: TaskSchema,
};