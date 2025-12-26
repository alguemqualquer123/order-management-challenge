import { UserRepository } from './repositories/UserRepository'
import { OrderRepository } from './repositories/OrderRepository'
import { AuthService } from './services/AuthService'
import { OrderService } from './services/orderService'
import { AuthController } from './controllers/auth'
import { OrdersController } from './controllers/orders'

export const userRepository = new UserRepository()
export const orderRepository = new OrderRepository()

export const authService = new AuthService(userRepository)
export const orderService = new OrderService(orderRepository)

export const authController = new AuthController(authService)
export const ordersController = new OrdersController(orderService)
