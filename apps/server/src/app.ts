import fastifyCors from '@fastify/cors'
import { contract } from '@lpgj/contracts'
import { initServer } from '@ts-rest/fastify'
import Fastify from 'fastify'

export const buildApp = () => {
  const app = Fastify({
    logger: true,
  })

  app.register(fastifyCors, { origin: '*' })

  const s = initServer()

  const router = s.router(contract, {
    hello: {
      getHello: async () => {
        return {
          status: 200 as const,
          body: { hello: 'world' },
        }
      },
    },
  })

  s.registerRouter(contract, router, app)

  return app
}
