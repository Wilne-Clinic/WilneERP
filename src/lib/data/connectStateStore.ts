// ./lib/data/createStateStore.ts

import { Collection, Db } from "mongodb";
import { connectMongoDB } from "@/infra/db/connectMongoDB";

declare global {
  var _StateCollections: Record<string, Collection<any>> | undefined;
}

const StateStoreInitializers: Record<string, (col: Collection<any>) => Promise<void>> = {
  EmployeeProfiles: async (collection) => {
    await collection.createIndex({
      email: 1,
    }, {
      unique: true,
      partialFilterExpression: { email: { $type: "string" } },
      name: "_idx_unique_email_",
    });
  },
  IdentitySessions: async (collection) => {
    await collection.createIndex({
      "expiresAt": 1
    }, {
      name: "_idx_ttl_expires_at_",
      expireAfterSeconds: 0,
    });
  },
  _AttendanceActivities: async (collection) => {
    await collection.createIndex({
      "expiresAt": 1
    }, {
      name: "_idx_ttl_expires_at_",
      expireAfterSeconds: 0,
    });
  },
};

export const connectStateStoreDB = async (): Promise<Db> => {
  const dbName = process.env.STATESTORE_NAME as string;

  if (!dbName) {
    throw new Error("Please add STATESTORE_NAME to your .env file");
  }

  if (process.env.NODE_ENV === "development") {
    let g = global as typeof globalThis & { _StateStore: Db; };

    if (g._StateStore) {
      return g._StateStore;
    }

    const client = await connectMongoDB();
    const db = client.db(dbName);
    g._StateStore = db;

    return db;
  }

  const client = await connectMongoDB();
  const db = client.db(dbName);

  return db;
};

export const connectStateStore = async <T extends { _id: string; }>(name: string): Promise<Collection<T>> => {
  if (process.env.NODE_ENV === "development") {
    if (!global._StateCollections) {
      global._StateCollections = {};
    }

    if (global._StateCollections[name]) {
      return global._StateCollections[name] as Collection<T>;
    }
  }

  const db = await connectStateStoreDB();
  const collection = db.collection<T>(name);

  if (StateStoreInitializers[name]) {
    await StateStoreInitializers[name](collection);
  }

  if (process.env.NODE_ENV === "development") {
    global._StateCollections![name] = collection;
  }

  return collection;
};
