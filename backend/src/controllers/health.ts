import type { RequestHandler } from 'express'

// Liveness only. Database readiness will be checked separately.
export const health: RequestHandler = (_req, res) => {
  res
    .set('Cache-Control', 'no-store')
    .json({ success: true, message: 'FlowForge backend is running' })
}
