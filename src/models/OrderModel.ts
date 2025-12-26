import mongoose, { Document, Schema } from 'mongoose'

export interface IService {
  name: string
  value: number
  status: 'PENDING' | 'DONE'
}

export interface IOrder extends Document {
  lab: string
  patient: string
  customer: string
  state: 'CREATED' | 'ANALYSIS' | 'COMPLETED'
  status: 'ACTIVE' | 'DELETED'
  services: IService[]
  userId: string | mongoose.Types.ObjectId
  createdAt: Date
  updatedAt?: Date
}

const ServiceSchema = new Schema<IService>({
  name: { type: String, required: true },
  value: { type: Number, required: true },
  status: { type: String, enum: ['PENDING', 'DONE'], default: 'PENDING' }
})

const OrderSchema = new Schema<IOrder>({
  lab: { type: String, required: true },
  patient: { type: String, required: true },
  customer: { type: String, required: true },
  state: { type: String, enum: ['CREATED', 'ANALYSIS', 'COMPLETED'], default: 'CREATED' },
  status: { type: String, enum: ['ACTIVE', 'DELETED'], default: 'ACTIVE' },
  services: { type: [ServiceSchema], required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true })

export const OrderModel = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema)
export default OrderModel