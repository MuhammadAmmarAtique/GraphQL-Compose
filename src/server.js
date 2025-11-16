// Main server — builds schemaComposer, adds task fields and starts Apollo Server. This uses apollo-server which
// includes a GraphQL Playground/Sandbox with subscription support.

// src/server.js
import { ApolloServer } from "apollo-server";
import { schemaComposer } from "graphql-compose";
import { connectMongo } from "./databases/mongoose.js";

// Import Task module
import { queries, mutations, subscriptions } from "./task/index.js";

// Add fields
schemaComposer.Query.addFields(queries);
schemaComposer.Mutation.addFields(mutations);
schemaComposer.Subscription.addFields(subscriptions);

// Build the executable schema
const schema = schemaComposer.buildSchema();

async function start() {
  const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/taskdb";
  await connectMongo(MONGO_URI);

  // Apollo Server
  const server = new ApolloServer({
    schema,
    // playground: true // apollo-server has built-in Playground/Sandbox by default in dev
    // You can pass context here if you need
  });

  const { url } = await server.listen({ port: 4000 });
  console.log(`🚀 Server ready at ${url}`);
  console.log(
    `▶ Open the GraphQL Sandbox at ${url} and try queries, mutations and subscriptions.`
  );
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
