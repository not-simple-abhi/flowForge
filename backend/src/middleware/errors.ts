import type { ErrorRequestHandler } from 'express'

export const handleError: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) return next(error)
  const code = error?.status
  const status =
    Number.isInteger(code) && code >= 400 && code < 500 ? code : 500
  const messages: Record<number, string> = {
    400: 'Invalid request body',
    413: 'Request body too large',
    415: 'Unsupported encoding',
    500: 'Internal server error',
  }
  if (status === 500) console.error('Unhandled request error', error?.name)
  res
    .status(status)
    .json({ success: false, message: messages[status] ?? 'Invalid request' })
}
