import { MongoClient } from "mongodb";
import { env } from "./env.js";

// Better Auth and this API use the same database name.
const DB_NAME = "final-project-car-wash";

/** @type {import("mongodb").MongoClient | undefined} */
let client;

/** @type {import("mongodb").Db | undefined} */
let db;

/**
 * Opens the MongoDB connection and checks it with a ping.
 * Safe to call more than once.
 *
 * @returns {Promise<import("mongodb").Db>}
 */
export async function connectToMongoDB() {
  if (db) {
    return db;
  }

  client = new MongoClient(env.mongoUri);
  await client.connect();

   db = client.db(DB_NAME);
  await db.command({ ping: 1 });

  console.log(`MongoDB connected: ${DB_NAME}`);
  return db;
}

const createCollection = await connectToMongoDB()
export const userCollection = createCollection.collection("user")
export const servicesCollection = createCollection.collection("services")
export const bookingsCollection = createCollection.collection("bookings")

/**
 * Returns the connected database.
 * Throws if the server tries to use MongoDB before connecting.
 *
 * @returns {import("mongodb").Db}
 */
export function getDB() {
  if (!db) {
    throw new Error("MongoDB is not connected. Call connectToMongoDB() first.");
  }

  return db;
}

/**
 * Shortcut for accessing a collection.
 * Example: getCollection("services")
 *
 * @param {string} name
 * @returns {import("mongodb").Collection<import("mongodb").Document>}
 */
export function getCollection(name) {
  return getDB().collection(name);
}

