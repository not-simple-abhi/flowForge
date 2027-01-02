import { Router } from 'express'
import { health } from '../controllers/health.ts'
export function api(checkDatabase?: () => Promise<unknown>) {
  const api = Router()
  api.get('/health', health)
  api.get('/ready', async (_req, res) => {
    res.set('Cache-Control', 'no-store')
    try {
      if (!checkDatabase) throw new Error('Missing database configuration')
      await checkDatabase()
      res.json({ success: true, message: 'Database ready' })
    } catch {
      res.status(503).json({ success: false, message: 'Database unavailable' })
    }
  })
  return api
}
