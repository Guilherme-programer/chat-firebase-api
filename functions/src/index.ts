import { NextFunction, Request, Response } from "express";
import * as admin from "firebase-admin";
import { DecodedIdToken } from "firebase-admin/auth";

// Extende a interface Request do Express
declare global {
  namespace Express {
    interface Request {
      user: DecodedIdToken;
    }
  }
}

/**
 * Middleware para validar o Firebase ID Token (JWT) no cabeçalho 'Authorization'.
 * Anexa as informações do usuário logado (DecodedIdToken) em req.user.
 */
export const isAuthenticated = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const authHeader = req.headers.authorization;

  // Usa admin.auth() DENTRO da função, onde admin já está inicializado
  const auth = admin.auth(); 

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).send({ error: "Unauthorized: No token provided or invalid format." });
    return;
  }

  const idToken = authHeader.split("Bearer ")[1];

  try {
    const decodedToken = await auth.verifyIdToken(idToken);
    req.user = decodedToken;
    next();
  } catch (error) {
    console.error("Error verifying Firebase ID token:", error);
    res.status(401).send({ error: "Unauthorized: Invalid or expired token." });
  }
};