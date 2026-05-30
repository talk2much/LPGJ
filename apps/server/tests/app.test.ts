import { expect, test } from 'vitest'

import { buildApp } from '../src/app.js'

test('GET /api/v1/hello', async () => {
  const app = buildApp()
  const response = await app.inject({
    method: 'GET',
    url: '/api/v1/hello',
  })

  expect(response.statusCode).toBe(200)
  expect(response.json()).toEqual({ hello: 'world' })
})
