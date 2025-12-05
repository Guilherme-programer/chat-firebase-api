"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
// Opções de configuração do Swagger JSDoc
const options = {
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
const swaggerSpec = (0, swagger_jsdoc_1.default)(options);
exports.default = swaggerSpec;
//# sourceMappingURL=swagger.js.map