import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { UserRepository } from '@/repositories/UserRepository'
import { BadRequestError, ConflictError, UnauthorizedError } from '@/errors/AppError'
import { isEmail } from '@/utils/validators'

export class AuthService {
  constructor(private userRepo: UserRepository) {}

  async register(email: string, password: string) {
    if (!email || !password) throw new BadRequestError('email and password required')
    if (!isEmail(email)) throw new BadRequestError('email is invalid')
    const exists = await this.userRepo.findByEmail(email)
    if (exists) throw new ConflictError('email already in use')
    const hashed = await bcrypt.hash(password, 10)
    return this.userRepo.create({ email, password: hashed })
  }

  async login(email: string, password: string) {
    if (!email || !password) throw new BadRequestError('email and password required')
    if (!isEmail(email)) throw new BadRequestError('email is invalid')
    const user = await this.userRepo.findByEmail(email)
    if (!user) throw new UnauthorizedError('invalid credentials')
    const valid = await bcrypt.compare(password, user.password)
    if (!valid) throw new UnauthorizedError('invalid credentials')
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET ?? 'secret', { expiresIn: '7d' })
    return token
  }

  verifyToken(token: string) {
    return jwt.verify(token, process.env.JWT_SECRET ?? 'secret')
  }
}