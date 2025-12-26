import { describe, it, expect } from 'vitest'
import { OrderService } from '@/services/OrderService'

const service = new OrderService({} as any)

describe('OrderService.advanceOrderState', () => {
  it('advances CREATED -> ANALYSIS', () => {
    expect(service.advanceOrderState('CREATED')).toBe('ANALYSIS')
  })

  it('advances ANALYSIS -> COMPLETED', () => {
    expect(service.advanceOrderState('ANALYSIS')).toBe('COMPLETED')
  })

  it('throws when trying to advance COMPLETED', () => {
    expect(() => service.advanceOrderState('COMPLETED')).toThrow('Cannot advance state')
  })
})