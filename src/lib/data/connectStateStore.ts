// ./lib/data/connectStateStore.ts

import { Db } from "mongodb";
import { connectMongoDB } from "@/infra/db/connectMongoDB";

const initializeStateStore = async (db: Db) => {
  // Create indexes for efficient querying

};

export const connectStateStore = async (): Promise<Db> => {
  const dbName = process.env.STATESTORE_NAME as string;

  if (!dbName) {
    throw new Error("Please add STATESTORE_NAME to your .env file");
  }

  let dbPromise: Promise<Db> | null = null;

  if (process.env.NODE_ENV === "development") {
    let g = global as typeof globalThis & { _stateStore: Db; };

    if (!g._stateStore) {
      const client = await connectMongoDB();
      const db = client.db(dbName);

      // Run indexing on first connection in dev
      await initializeStateStore(db);
      g._stateStore = db;
    }

    return g._stateStore;
  } else {
    const client = await connectMongoDB();
    const db = client.db(dbName);
    await initializeStateStore(db);

    return db;
  }
};
