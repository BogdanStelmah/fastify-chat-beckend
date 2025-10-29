import Fastify from "fastify";

export async function buildApp() {
    const app = Fastify({ logger: true });

    // app.get('/ping', async (request, reply) => {
    //     return 'pong\n'
    // })

    return app;
}