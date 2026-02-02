export const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API REST Tienda Ficticia',
      version: '1.0.0',
      description: 'API for E-commerce with JWT and Roles',
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/routes/*.ts'],
};
