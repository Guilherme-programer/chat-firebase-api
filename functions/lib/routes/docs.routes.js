"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
// Importa a especificação gerada
const swagger_1 = __importDefault(require("../swagger"));
const router = (0, express_1.Router)();
/**
 * @swagger
 * /docs:
 * get:
 * summary: Documentação da API (Swagger UI).
 * tags:
 * - Documentation
 * responses:
 * 200:
 * description: Documentação HTML da API.
 */
router.use("/", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.default));
exports.default = router;
//# sourceMappingURL=docs.routes.js.map