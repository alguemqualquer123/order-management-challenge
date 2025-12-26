import { Request, NextFunction } from 'express'
import { authService } from '@/container'
import { UnauthorizedError } from '@/errors/AppError'

export async function ensureAuth(req: Request, _res: any, next: NextFunction) {
  const auth = req.headers.authorization
  if (!auth || !auth.startsWith('Bearer ')) return next(new UnauthorizedError('Missing or invalid authorization header'))

  const token = auth.split(' ')[1]
  try {
    const payload: any = authService.verifyToken(token)
    ;(req as any).userId = payload.userId
    next()
  } catch (err: any) {
    return next(new UnauthorizedError('Invalid or expired token'))
  }
}