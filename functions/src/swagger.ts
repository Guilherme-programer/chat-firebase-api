import swaggerJSDoc from "swagger-jsdoc";

// Opções de configuração do Swagger JSDoc
const options: swaggerJSDoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Chat API (Firebase + Express)",
      version: "1.0.0",
      description: "API de backend para uma aplicação de chat, usando Firebase Cloud Functions (Express + TypeScript), Firestore e Realtime Database.",
    },
    servers: [
      {
        // Esta é a URL base da nossa função Express
        url: "/api",
        description: "Servidor de Produção/Emulação (Rota Express)"
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Firebase ID Token",
        },
      },
    },
  },
  // Caminhos para arquivos que contêm anotações JSDoc (nossas rotas)
  apis: ["./lib/routes/*.js"], // Aponta para arquivos JS compilados em 'lib'
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;