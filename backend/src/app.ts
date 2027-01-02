import express from 'express'
import cors from 'cors'
import { api } from './routes/api.ts'
import { handleError } from './middleware/errors.ts'

export function createApp(
  origin: string,
  checkDatabase?: () => Promise<unknown>,
) {
  const app = express()
  app.disable('x-powered-by')
  app.use((req, res, next) => {
    const start = Date.now()
    res.once('finish', () =>
      console.log(
        req.method,
        req.path,
        res.statusCode,
        Date.now() - start + 'ms',
      ),
    )
    next()
  })
  app.use(cors({ origin: [origin] }))
  app.use(express.json({ limit: '100kb' }))
  app.use('/api', api(checkDatabase))
  app.use((_req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' })
  })
  app.use(handleError)
  return app
}
