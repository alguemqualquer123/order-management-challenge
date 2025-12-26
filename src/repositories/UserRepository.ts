import UserModel, { IUser } from '@/models/UserModel'

export class UserRepository {
  async findByEmail(email: string) {
    return UserModel.findOne({ email }).exec() as Promise<IUser | null>
  }

  async create(data: { email: string; password: string }) {
    return UserModel.create(data)
  }

  async findById(id: string) {
    return UserModel.findById(id).exec() as Promise<IUser | null>
  }
}