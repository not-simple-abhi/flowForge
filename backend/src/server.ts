import { createApp } from './app.ts'
import { readConfig } from './config.ts'

const { port, origin } = readConfig(process.env)
const server = createApp(origin).listen(port, '127.0.0.1', () => {
  console.log('FlowForge API listening at http://127.0.0.1:' + port)
})
for (const signal of ['SIGINT', 'SIGTERM'])
  process.once(signal, () => server.close())
