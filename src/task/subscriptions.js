// Simple in-memory PubSub. This will allow testing subscriptions in Apollo Sandbox 
// (GraphQL Playground/Sandbox supports subscriptions via WS):

// src/task/subscriptions.js
import { PubSub } from "graphql-subscriptions";
import { TaskTC } from "./types.js";

export const pubsub = new PubSub();
export const TASK_ADDED = "TASK_ADDED";

export const publishTaskAdded = (task) => {
  pubsub.publish(TASK_ADDED, { taskAdded: task });
};

export const taskSubscriptions = {
  taskAdded: {
    type: TaskTC.getType(),
    subscribe: () => pubsub.asyncIterator(TASK_ADDED),
    resolve: (payload) => payload.taskAdded,
  },
};
