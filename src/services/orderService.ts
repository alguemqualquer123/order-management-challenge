import { OrderRepository } from '@/repositories/OrderRepository'
import { BadRequestError, NotFoundError, ForbiddenError } from '@/errors/AppError'

export class OrderService {
  constructor(private orderRepo: OrderRepository) {}

  validateCreateOrder(services: { name: string; value: number }[]) {
    if (!services || services.length === 0) throw new BadRequestError('Order must include services')
    const invalid = services.some((s) => typeof s.value !== 'number' || s.value < 0)
    if (invalid) throw new BadRequestError('Each service must have a non-negative numeric value')
    const total = services.reduce((s, it) => s + (it.value ?? 0), 0)
    if (total <= 0) throw new BadRequestError('Order total must be greater than 0')
  }

  async createOrder(userId: string, data: { lab: string; patient: string; customer: string; services: { name: string; value: number }[] }) {
    this.validateCreateOrder(data.services)
    return this.orderRepo.create({ ...data, userId })
  }

  async listOrders({ page = 1, limit = 10, state }: { page?: number; limit?: number; state?: string | undefined }) {
    return this.orderRepo.findMany({ page, limit, state })
  }

  advanceOrderState(current: string): string {
    if (current === 'CREATED') return 'ANALYSIS'
    if (current === 'ANALYSIS') return 'COMPLETED'
    throw new Error('Cannot advance state')
  }

  async advanceOrder(id: string, userId: string) {
    const order = await this.orderRepo.findById(id)
    if (!order) throw new Error('Order not found')
    if (String(order.userId) !== String(userId)) throw new Error('Forbidden')

    const next = this.advanceOrderState(order.state as any)
    return this.orderRepo.updateState(id, next)
  }

  async deleteOrder(id: string, userId: string) {
    const order = await this.orderRepo.findById(id)
    if (!order) throw new Error('Order not found')
    if (String(order.userId) !== String(userId)) throw new Error('Forbidden')
    return this.orderRepo.markDeleted(id)
  }
}
