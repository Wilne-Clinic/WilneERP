// ./lib/data/createEventStore.ts

import { IEvent, IEventStore } from "atomservices";
import { Collection } from "mongodb";
import { connectMongoDB } from "@/infra/db/connectMongoDB";

declare global {
  var _EventCollection: Collection<IEvent> | undefined;
}

const initializeEventStore = async (collection: Collection<IEvent>) => {
  // Create indexes for efficient querying

  // Ensure we can't have duplicate versions for the same aggregate
  await collection.createIndex(
    { aggregateID: 1, _version: 1 },
    { unique: true, name: "_idx_concurrency_guard" }
  );
};

const connectCollection = async (dbName: string): Promise<Collection<IEvent>> => {
  const collectionName = "Events";

  if (process.env.NODE_ENV === "development" && global._EventCollection) {
    return global._EventCollection;
  }

  const client = await connectMongoDB();
  const db = client.db(dbName);
  const collection = db.collection<IEvent>(collectionName);

  await initializeEventStore(collection);

  if (process.env.NODE_ENV === "development") {
    global._EventCollection = collection;
  }

  return collection;
};

export const createEventStore = (): IEventStore => {
  const dbName = process.env.EVENTSTORE_NAME as string;

  if (!dbName) {
    throw new Error("Please add EVENTSTORE_NAME to your .env file");
  }

  return {
    append: async (event) => {
      try {
        const collection = await connectCollection(dbName);
        await collection.insertOne({ ...event });
      } catch (error: any) {
        if (error.code === 11000) {
          throw new Error(`Concurrency Conflict: Aggregate ${event.aggregateID} version ${event._version} already exists.`);
        }

        throw error;
      }
    },
    getVersion: async (aggregateID) => {
      const collection = await connectCollection(dbName);
      const lastEvent = await collection.findOne({
        aggregateID
      }, {
        sort: { _version: -1 },
        projection: { _version: 1 },
      });

      return lastEvent?._version ?? -1;
    },
  };
};
