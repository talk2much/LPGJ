import { initContract } from '@ts-rest/core'
import { z } from 'zod'

const c = initContract()

export const contract = c.router({
  hello: {
    getHello: {
      method: 'GET',
      path: '/api/v1/hello',
      responses: {
        200: z.object({
          hello: z.string(),
        }),
      },
      summary: '测试连接接口 - 返回 hello world',
    },
  },
})

export type AppContract = typeof contract
