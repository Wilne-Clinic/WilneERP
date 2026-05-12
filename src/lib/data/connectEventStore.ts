// ./lib/data/connectEventStore.ts

import { IEvent, IEventStore } from "atomservices";
import { Collection, ObjectId } from "mongodb";
import { connectMongoDB } from "@/infra/db/connectMongoDB";

const initializeEventStore = async (collection: Collection<IEvent>) => {
  // Create indexes for efficient querying

  // Ensure we can't have duplicate versions for the same aggregate
  await collection.createIndex(
    { aggregateID: 1, _version: 1 },
    { unique: true, name: "_idx_concurrency_guard" }
  );
};

const createEventStore = async (dbName: string): Promise<IEventStore> => {
  const collectionName = "Events";
  const client = await connectMongoDB();
  const db = await client.db(dbName);
  const collection = db.collection<IEvent>(collectionName);

  await initializeEventStore(collection);

  return {
    append: async (event: IEvent) => {
      try {
        await collection.insertOne({ ...event });
      } catch (error: any) {
        if (error.code === 11000) {
          throw new Error(`Concurrency Conflict: Aggregate ${event.aggregateID} version ${event._version} already exists.`);
        }
        throw error;
      }
    },
  };
};

export const connectEventStore = async (): Promise<IEventStore> => {
  const dbName = process.env.EVENTSTORE_NAME as string;

  if (!dbName) {
    throw new Error("Please add EVENTSTORE_NAME to your .env file");
  }

  let storePromise: Promise<IEventStore> | null = null;

  if (process.env.NODE_ENV === "development") {
    let g = global as typeof globalThis & { _eventStore: IEventStore; };

    if (!g._eventStore) {
      if (!storePromise) {
        storePromise = createEventStore(dbName);
      }

      g._eventStore = await storePromise;
    }

    return g._eventStore;
  } else {
    if (!storePromise) {
      storePromise = createEventStore(dbName);
    }

    return await storePromise;
  }
};
