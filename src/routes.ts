import { Router } from 'express'
import { ensureAuth } from './middlewares/auth'
import { authController, ordersController } from './container'

const router = Router()

router.post('/auth/register', authController.register.bind(authController))
router.post('/auth/login', authController.login.bind(authController))

router.post('/orders', ensureAuth, ordersController.createOrder.bind(ordersController))
router.get('/orders', ensureAuth, ordersController.listOrders.bind(ordersController))
router.patch('/orders/:id/advance', ensureAuth, ordersController.advanceOrder.bind(ordersController))
router.delete('/orders/:id', ensureAuth, ordersController.deleteOrder.bind(ordersController))

export default router