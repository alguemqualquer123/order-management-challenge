import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import UserModel from '@/models/UserModel'
import OrderModel from '@/models/OrderModel'
import { MongoMemoryServer } from 'mongodb-memory-server'

async function main() {
  let uri = process.env.MONGODB_URI || process.env.DATABASE_URL || 'mongodb://localhost:27017/order_db'
  let mongod: MongoMemoryServer | null = null

  try {
    await mongoose.connect(uri)
  } catch (e) {
    console.warn('Could not connect to MongoDB at', uri, ' — spinning up in-memory MongoDB')
    mongod = await MongoMemoryServer.create()
    uri = mongod.getUri()
    await mongoose.connect(uri)
  }

  const password = await bcrypt.hash('changeme', 10)

  const existing = await UserModel.findOne({ email: 'admin@example.com' }).exec()
  let user
  if (!existing) {
    user = await UserModel.create({ email: 'admin@example.com', password })
  } else {
    user = existing
  }

  const order = await OrderModel.create({
    lab: 'LabX',
    patient: 'Fulano',
    customer: 'Hospital Y',
    userId: user._id,
    services: [ { name: 'Hemograma', value: 50 }, { name: 'Bioquímica', value: 120 } ]
  })

  console.log({ user, order })
  await mongoose.disconnect()
  if (mongod) await mongod.stop()
}

main()
  .catch((e) => { console.error(e); process.exit(1) })