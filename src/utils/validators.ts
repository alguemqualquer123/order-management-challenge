export function isEmail(email: unknown): boolean {
  if (typeof email !== 'string') return false
  const normalized = email.trim().toLowerCase()
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(normalized)
}
