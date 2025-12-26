import { describe, it, expect } from 'vitest'
import { OrderService } from '@/services/orderService'

const fakeRepo = {
  findById: async (id: string) => ({ id, userId: 'owner-id', state: 'CREATED' }),
  updateState: async () => ({}),
  markDeleted: async () => ({})
}

describe('OrderService authorization', () => {
  it('throws Forbidden when advancing an order not owned by user', async () => {
    const service = new OrderService(fakeRepo as any)
    await expect(service.advanceOrder('some-id', 'other-user')).rejects.toThrow('Forbidden')
  })

  it('throws Forbidden when deleting an order not owned by user', async () => {
    const service = new OrderService(fakeRepo as any)
    await expect(service.deleteOrder('some-id', 'other-user')).rejects.toThrow('Forbidden')
  })
})