"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const rooms_controller_1 = require("../controllers/rooms.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const router = (0, express_1.Router)();
// Todas as rotas de salas requerem autenticação
router.use(auth_middleware_1.isAuthenticated);
/**
 * @swagger
 * /rooms:
 * post:
 * summary: Cria uma nova sala de chat.
 * tags:
 * - Rooms
 * security:
 * - bearerAuth: []
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * name:
 * type: string
 * description: Nome da sala.
 * isPrivate:
 * type: boolean
 * description: Se a sala é privada (default: false).
 * responses:
 * 201:
 * description: Sala criada com sucesso.
 * get:
 * summary: Lista as salas públicas.
 * tags:
 * - Rooms
 * security:
 * - bearerAuth: []
 * responses:
 * 200:
 * description: Lista de salas.
 */
router.route("/")
    .post(rooms_controller_1.createRoom)
    .get(rooms_controller_1.getRooms);
/**
 * @swagger
 * /rooms/{roomId}/join:
 * post:
 * summary: Adiciona o usuário logado a uma sala.
 * tags:
 * - Rooms
 * security:
 * - bearerAuth: []
 * parameters:
 * - in: path
 * name: roomId
 * required: true
 * schema:
 * type: string
 * responses:
 * 200:
 * description: Usuário entrou na sala.
 */
router.post("/:roomId/join", rooms_controller_1.joinRoom);
/**
 * @swagger
 * /rooms/{roomId}/leave:
 * post:
 * summary: Remove o usuário logado de uma sala.
 * tags:
 * - Rooms
 * security:
 * - bearerAuth: []
 * parameters:
 * - in: path
 * name: roomId
 * required: true
 * schema:
 * type: string
 * responses:
 * 200:
 * description: Usuário saiu da sala.
 */
router.post("/:roomId/leave", rooms_controller_1.leaveRoom);
exports.default = router;
//# sourceMappingURL=rooms.routes.js.map