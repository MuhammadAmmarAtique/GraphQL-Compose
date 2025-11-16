// src/databases/mongoose.js
// Helper to connect to MongoDB and export mongoose instance.
import { connect } from "mongoose";

export async function connectMongo(uri) {
  await connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log("✅ Connected to MongoDB");
}

 
