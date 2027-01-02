export function readConfig(env: NodeJS.ProcessEnv) {
  const port = Number(env.PORT ?? 5050)
  if (!Number.isInteger(port) || port < 1 || port > 65535)
    throw new Error('PORT must be an integer from 1 to 65535')
  const url = new URL(env.FRONTEND_URL ?? 'http://localhost:5173')
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.pathname !== '/' ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  )
    throw new Error('FRONTEND_URL must be an HTTP or HTTPS origin')
  return { port, origin: url.origin }
}
