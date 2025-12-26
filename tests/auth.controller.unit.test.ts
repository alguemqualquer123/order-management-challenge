import { describe, it, expect, vi } from 'vitest'
import { AuthController } from '@/controllers/auth'
import { ConflictError } from '@/errors/AppError'

describe('AuthController (unit)', () => {
  it('returns success message on register', async () => {
    const fakeAuthService: any = { register: vi.fn(async () => ({ _id: '123', email: 'a@b.com' })) }
    const controller = new AuthController(fakeAuthService)

    const req: any = { body: { email: 'a@b.com', password: 'pass' } }
    const json = vi.fn()
    const res: any = { status: vi.fn(() => ({ json })) }
    const next = vi.fn()

    await controller.register(req, res, next)
    expect(res.status).toHaveBeenCalledWith(201)
    expect(json).toHaveBeenCalledWith({ message: 'Account created successfully' })
    expect(next).not.toHaveBeenCalled()
  })

  it('forwards conflict errors to next', async () => {
    const fakeAuthService: any = { register: vi.fn(async () => { throw new ConflictError('email already in use') }) }
    const controller = new AuthController(fakeAuthService)

    const req: any = { body: { email: 'a@b.com', password: 'pass' } }
    const res: any = { status: vi.fn(() => ({ json: vi.fn() })) }
    const next = vi.fn()

    await controller.register(req, res, next)
    expect(next).toHaveBeenCalled()
  })
})