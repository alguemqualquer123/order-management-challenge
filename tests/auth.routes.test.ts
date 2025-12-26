import request from 'supertest'
import app from '@/app'
import { describe, it, expect } from 'vitest'

describe('Auth routes (integration)', () => {
  it('returns 400 and sanitized message when email missing', async () => {
    const res = await request(app).post('/auth/register').send({ password: 'pass' })
    expect(res.status).toBe(400)
    expect(res.body).toHaveProperty('message', 'email and password required')
    expect(res.body).not.toHaveProperty('stack')
  })

  it('returns 400 and sanitized message when email invalid', async () => {
    const res = await request(app).post('/auth/register').send({ email: 'bad', password: 'pass' })
    expect(res.status).toBe(400)
    expect(res.body).toHaveProperty('message', 'email is invalid')
    expect(res.body).not.toHaveProperty('stack')
  })
})