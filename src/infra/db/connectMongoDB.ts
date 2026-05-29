import { MongoClient, Db } from "mongodb";

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

export const connectMongoDB = async (): Promise<MongoClient> => {
  const uri = process.env.MONGODB_URI as string;

  if (!uri) {
    throw new Error("Please add MONGODB_URI to your .env file");
  }

  if (clientPromise) {
    return clientPromise;
  }

  if (process.env.NODE_ENV === "development") {
    let g = global as typeof globalThis & {
      _mongoClientPromise?: Promise<MongoClient>
    };

    if (!g._mongoClientPromise) {
      client = new MongoClient(uri);
      g._mongoClientPromise = client.connect();
    }

    clientPromise = g._mongoClientPromise;
  } else {
    const client = new MongoClient(uri);
    clientPromise = client.connect();
  }

  return clientPromise;
};
