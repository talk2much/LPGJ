import { contract } from '@lpgj/contracts'
import { createTaroApiAdapter } from '@lpgj/miniapp-common'
import { initQueryClient } from '@ts-rest/react-query'

const taroAdapter = createTaroApiAdapter()

export const apiClient = initQueryClient(contract, {
  baseUrl: 'http://localhost:3000',
  baseHeaders: {},
  api: taroAdapter.api as any, // bypassing strict fastify type definition error
})
