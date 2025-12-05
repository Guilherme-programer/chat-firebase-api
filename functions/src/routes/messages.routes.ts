import { Router } from "express";
import { getHistory, sendMessage } from "../controllers/messages.controller";
import { isAuthenticated } from "../middlewares/auth.middleware";

const router = Router();

// Todas as rotas de mensagens requerem autenticação
router.use(isAuthenticated);

/**
 * @swagger
 * /messages/{roomId}:
 * post:
 * summary: Envia uma mensagem para uma sala específica.
 * tags:
 * - Messages
 * security:
 * - bearerAuth: []
 * parameters:
 * - in: path
 * name: roomId
 * required: true
 * schema:
 * type: string
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * text:
 * type: string
 * description: Conteúdo da mensagem.
 * responses:
 * 201:
 * description: Mensagem enviada com sucesso.
 * 400:
 * description: O texto da mensagem está vazio.
 * get:
 * summary: Obtém o histórico de mensagens de uma sala (paginado).
 * tags:
 * - Messages
 * security:
 * - bearerAuth: []
 * parameters:
 * - in: path
 * name: roomId
 * required: true
 * schema:
 * type: string
 * - in: query
 * name: limit
 * schema:
 * type: integer
 * default: 50
 * description: Número máximo de mensagens a retornar.
 * - in: query
 * name: endAt
 * schema:
 * type: string
 * description: ID da última mensagem vista (para paginação).
 * responses:
 * 200:
 * description: Histórico de mensagens.
 */
router.route("/:roomId")
  .post(sendMessage)
  .get(getHistory);

export default router;