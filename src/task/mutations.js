// Expose create / update / remove and the custom markDone.
// src/task/mutations.js
import { TaskTC } from "./types.js";

const taskMutations = {
  createTask: TaskTC.getResolver("createOne"),
  updateTask: TaskTC.getResolver("updateById"),
  deleteTask: TaskTC.getResolver("removeById"),
  markTaskDone: TaskTC.getResolver("markDone"),
};

export default taskMutations;
