import Fastify from "fastify";

if (import.meta.main) {
  const app = Fastify({
    logger: true
  });

  await app.register(import("@fastify/swagger"));

  await app.register(import("@fastify/swagger-ui"), {
    routePrefix: "/documentation",
    uiConfig: {
      docExpansion: "full",
      deepLinking: false
    },
    staticCSP: true,
    transformStaticCSP: (header) => header,
    transformSpecificationClone: true
  });

  await app.listen({ port: 3000 });
}
