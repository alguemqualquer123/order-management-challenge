import { Request, Response, NextFunction } from 'express'
import { OrderService } from '@/services/orderService'
import { BadRequestError } from '@/errors/AppError'

export class OrdersController {
  constructor(private orderService: OrderService) {}

  async createOrder(req: Request, res: Response, next: NextFunction) {
    const userId = (req as any).userId
    try {
      const { lab, patient, customer, services } = req.body
      const order = await this.orderService.createOrder(userId, { lab, patient, customer, services })
      return res.status(201).json(order)
    } catch (err: any) {
      return next(err)
    }
  }

  async listOrders(req: Request, res: Response, next: NextFunction) {
    const { page = '1', limit = '10', state } = req.query as any
    try {
      const result = await this.orderService.listOrders({ page: Number(page), limit: Number(limit), state })
      return res.json(result)
    } catch (err: any) {
      return next(err)
    }
  }

  async advanceOrder(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params
    const userId = (req as any).userId
    try {
      const updated = await this.orderService.advanceOrder(id, userId)
      return res.json(updated)
    } catch (err: any) {
      return next(err)
    }
  }

  async deleteOrder(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params
    const userId = (req as any).userId
    try {
      const updated = await this.orderService.deleteOrder(id, userId)
      return res.json(updated)
    } catch (err: any) {
      return next(err)
    }
  }
}
