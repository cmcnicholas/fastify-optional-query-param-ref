const fastify = require("fastify")();

main();

async function main() {
  await fastify.register(require("@fastify/swagger"), {
    openapi: {
      openapi: "3.0.0",
    },
  });

  fastify.addSchema({
    $id: "CoringUploadTypeApiModel",
    type: "string",
    enum: ["health_safety", "coring"],
  });

  fastify.get(
    "/some-route",
    {
      schema: {
        query: {
          type: "object",
          required: ["thing"],
          properties: {
            thing: {
              anyOf: [
                { type: "string", const: "health_safety" },
                { type: "string", const: "coring" },
              ],
              $ref: "CoringUploadTypeApiModel",
            },
            other: { type: "string" },
          },
        },
        response: {
          200: {
            type: "object",
            properties: {
              hello: { type: "string" },
            },
          },
        },
      },
    },
    (req, reply) => {
      reply.code(200).send({ hello: "world" });
    }
  );

  await fastify.ready();

  console.log(JSON.stringify(fastify.swagger(), null, 2));
}
