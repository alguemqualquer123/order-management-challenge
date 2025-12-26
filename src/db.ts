import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'

let mongod: MongoMemoryServer | null = null

export async function connectDB() {
  let uri = process.env.MONGODB_URI || process.env.DATABASE_URL || 'mongodb://localhost:27017/order_db'
  try {
    await mongoose.connect(uri)
    console.log('MongoDB connected:', uri)
  } catch (e) {
    console.warn('Could not connect to MongoDB at', uri, ' — starting in-memory MongoDB')
    mongod = await MongoMemoryServer.create()
    uri = mongod.getUri()
    await mongoose.connect(uri)
    console.log('MongoDB in-memory connected')
  }
}

export async function disconnectDB() {
  await mongoose.disconnect()
  if (mongod) await mongod.stop()
}