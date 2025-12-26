import OrderModel, { IOrder } from '@/models/OrderModel'

export class OrderRepository {
  async create(data: { lab: string; patient: string; customer: string; services: { name: string; value: number }[]; userId: string }) {
    return OrderModel.create({
      lab: data.lab,
      patient: data.patient,
      customer: data.customer,
      userId: data.userId,
      services: data.services
    })
  }

  async findById(id: string) {
    return OrderModel.findById(id).exec() as Promise<IOrder | null>
  }

  async findMany(options: { page?: number; limit?: number; state?: string | undefined }) {
    const { page = 1, limit = 10, state } = options
    const skip = (page - 1) * limit
    const filter: any = {}
    if (state) filter.state = state

    return OrderModel.find(filter).populate('userId', 'email').skip(skip).limit(limit).sort({ createdAt: -1 }).exec()
  }

  async updateState(id: string, state: string) {
    return OrderModel.findByIdAndUpdate(id, { state }, { new: true }).exec()
  }

  async markDeleted(id: string) {
    return OrderModel.findByIdAndUpdate(id, { status: 'DELETED' }, { new: true }).exec()
  }
}