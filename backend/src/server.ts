import { createDatabase } from './database.ts'
import { createApp } from './app.ts'
import { readConfig } from './config.ts'

const { port, origin } = readConfig(process.env)
const db = process.env.DATABASE_URL
  ? createDatabase(process.env.DATABASE_URL)
  : undefined
const probe = db ? () => db.user.findFirst({ select: { id: true } }) : undefined
const server = createApp(origin, probe).listen(port, '127.0.0.1', () => {
  console.log('FlowForge API listening at http://127.0.0.1:' + port)
})
for (const signal of ['SIGINT', 'SIGTERM'])
  process.once(signal, () =>
    server.close(() => {
      void db?.$disconnect()
    }),
  )
