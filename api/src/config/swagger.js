import swaggerJSDoc from "swagger-jsdoc";

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "🛡️ API Sécurisée - LiveCampus",
    version: "1.0.0",
    description: "Api pour consulter nos produits",
    contact: {
      name: "Support Sécurité",
      email: "jd@livecampus.fr",
    },
  },
  servers: [
    {
      url: "http://localhost:3001",
      description: "Serveur de développement",
    },
  ],
  components: {
    securitySchemes: {
      ApiKeyAuth: {
        type: "apiKey",
        in: "header",
        name: "x-api-key",
        description: "Clé API pour sécuriser l’accès aux routes",
      },
    },
  },
  security: [{ ApiKeyAuth: [] }],
};

const options = {
  swaggerDefinition,
  apis: ["**/*.routes.js"],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
