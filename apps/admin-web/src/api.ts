import { contract } from '@lpgj/contracts'
import { initQueryClient } from '@ts-rest/react-query'

export const apiClient = initQueryClient(contract, {
  baseUrl: 'http://localhost:3000',
  baseHeaders: {},
})
