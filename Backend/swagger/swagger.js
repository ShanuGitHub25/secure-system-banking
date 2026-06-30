const swaggerJSDoc = require('swagger-jsdoc');

/**
 * Swagger/OpenAPI configuration for the Secure Banking Management System API.
 * Scans route files for JSDoc @swagger annotations.
 */
const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Secure Banking Management System API',
      version: '1.0.0',
      description:
        'REST API documentation for the Secure Banking Management System, ' +
        'featuring JWT authentication, RBAC, and secure transaction handling.',
      contact: {
        name: 'API Support',
      },
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Local development server',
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
  apis: ['./routes/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;