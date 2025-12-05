import { Router } from "express";
import swaggerUi from "swagger-ui-express";
// Importa a especificação gerada
import swaggerSpec from "../swagger";

const router = Router();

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
router.use("/", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default router;