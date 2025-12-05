"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const users_controller_1 = require("../controllers/users.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const router = (0, express_1.Router)();
// Todas as rotas de usuário requerem autenticação
router.use(auth_middleware_1.isAuthenticated);
/**
 * @swagger
 * /users/profile:
 * get:
 * summary: Obtém o perfil do usuário logado.
 * tags:
 * - Users
 * security:
 * - bearerAuth: []
 * responses:
 * 200:
 * description: Perfil do usuário.
 * 401:
 * description: Não autorizado (token inválido/ausente).
 * 404:
 * description: Perfil não encontrado.
 * patch:
 * summary: Atualiza o perfil do usuário logado.
 * tags:
 * - Users
 * security:
 * - bearerAuth: []
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * username:
 * type: string
 * avatarUrl:
 * type: string
 * responses:
 * 200:
 * description: Perfil atualizado com sucesso.
 */
router.get("/profile", users_controller_1.getProfile);
router.patch("/profile", users_controller_1.updateProfile);
/**
 * @swagger
 * /users:
 * delete:
 * summary: Deleta o perfil do usuário logado (Firestore).
 * tags:
 * - Users
 * security:
 * - bearerAuth: []
 * responses:
 * 200:
 * description: Perfil deletado.
 */
router.delete("/", users_controller_1.deleteUser);
exports.default = router;
//# sourceMappingURL=users.routes.js.map