import { Request, Response, NextFunction } from 'express'
import { AuthService } from '@/services/AuthService'
import { BadRequestError } from '@/errors/AppError'

export class AuthController {
  constructor(private authService: AuthService) {}

  async register(req: Request, res: Response, next: NextFunction) {
    const { email, password } = req.body
    if (!email || !password) return next(new BadRequestError('email and password required'))

    try {
      await this.authService.register(email, password)
      return res.status(201).json({ message: 'Account created successfully' })
    } catch (err: any) {
      return next(err)
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    const { email, password } = req.body
    if (!email || !password) return next(new BadRequestError('email and password required'))

    try {
      const token = await this.authService.login(email, password)
      return res.json({ token })
    } catch (err: any) {
      return next(err)
    }
  }
}
