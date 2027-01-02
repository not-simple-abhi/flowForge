import { test } from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { createDatabase } from '../src/database.ts'

test('a migrated database accepts a user and rejects a duplicate email', async (t) => {
  const url = process.env.TEST_DATABASE_URL
  assert(url, 'Set TEST_DATABASE_URL to a migrated test database')
  const db = createDatabase(url)
  t.after(async () => {
    await db.$disconnect()
  })
  const data = {
    email: randomUUID() + '@example.test',
    name: 'Test',
    passwordHash: 'test-fixture',
  }
  await assert.rejects(
    db.$transaction(async (tx) => {
      const user = await tx.user.create({ data })
      assert.equal(
        (await tx.user.findUniqueOrThrow({ where: { email: data.email } })).id,
        user.id,
      )
      await tx.user.create({ data })
      throw new Error('Expected duplicate email to fail')
    }),
    { code: 'P2002' },
  )
  assert.equal(await db.user.findUnique({ where: { email: data.email } }), null)
})
