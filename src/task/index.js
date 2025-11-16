// Combine queries / mutations / subscriptions to export to main schema.
// src/task/index.js
import taskQueries from "./queries.js";
import taskMutations from "./mutations.js";
import { taskSubscriptions } from "./subscriptions.js";

export const queries = taskQueries;
export const mutations = taskMutations;
export const subscriptions = taskSubscriptions;