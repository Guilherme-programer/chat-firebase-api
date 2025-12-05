import { Router } from "express";
import { deleteUser, getProfile, updateProfile } from "../controllers/users.controller";
import { isAuthenticated } from "../middlewares/auth.middleware";

const router = Router();

// Todas as rotas de usuário requerem autenticação
router.use(isAuthenticated);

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
router.get("/profile", getProfile);
router.patch("/profile", updateProfile);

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
router.delete("/", deleteUser);

export default router;