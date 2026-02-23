import { initClient } from '@ts-rest/core'
import { beforeEach, describe, expect, it } from 'vitest'

import { contract } from '../../contract'

// 假设契约位置

const client = initClient(contract, {
  baseUrl: 'http://localhost:3000',
  baseHeaders: {},
})

describe('User API Integration', () => {
  it('should fetch user profile successfully', async () => {
    const response = await client.getUserProfile({
      params: { id: 'user-1' },
    })

    expect(response.status).toBe(200)
    if (response.status === 200) {
      expect(response.body.name).toBeDefined()
    }
  })

  it('should return 404 for non-existent user', async () => {
    const response = await client.getUserProfile({
      params: { id: 'non-existent' },
    })

    expect(response.status).toBe(404)
  })
})
