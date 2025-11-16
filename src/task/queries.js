// src/task/queries.js
// Expose generated queries (findById, findMany).
import { TaskTC } from "./types.js";

const taskQueries = {
  taskById: TaskTC.getResolver("findById"),
  taskList: TaskTC.getResolver("findMany"),
};

export default taskQueries;
