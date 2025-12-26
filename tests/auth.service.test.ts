import { describe, it, expect } from 'vitest'
import { AuthService } from '@/services/AuthService'

describe('AuthService email validation', () => {
  it('throws BadRequest for invalid email on register', async () => {
    const fakeRepo: any = { findByEmail: async () => null, create: async (d:any) => ({ ...d, _id: 'id' }) }
    const srv = new AuthService(fakeRepo)
    await expect(srv.register('not-an-email', 'pass')).rejects.toThrow('email is invalid')
  })

  it('throws BadRequest for invalid email on login', async () => {
    const fakeRepo: any = { findByEmail: async () => ({ password: '$2a$10$invalidhash' }) }
    const srv = new AuthService(fakeRepo)
    await expect(srv.login('bad-email', 'pass')).rejects.toThrow('email is invalid')
  })
})