import { Request, Response } from "express";
import * as admin from "firebase-admin";

// REMOVEMOS: const firestore = admin.firestore();

// --- Funções do Controller ---

/**
 * Obtém o perfil do usuário logado do Firestore.
 */
export const getProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    // OBTEMOS A REFERÊNCIA AQUI
    const firestore = admin.firestore();
    
    const user = req.user;
    const userDoc = await firestore.collection("users").doc(user.uid).get();

    if (!userDoc.exists) {
      res.status(404).send({ error: "User profile not found in Firestore." });
      return;
    }

    res.status(200).send({ id: userDoc.id, ...userDoc.data() });
  } catch (error) {
    console.error("Error getting user profile:", error);
    res.status(500).send({ error: "Internal Server Error." });
  }
};

/**
 * Atualiza o perfil do usuário logado.
 */
export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    // OBTEMOS A REFERÊNCIA AQUI
    const firestore = admin.firestore();

    const user = req.user;
    const { username, avatarUrl } = req.body;
    const updates: { [key: string]: any } = {};

    if (username) updates.username = username;
    if (avatarUrl) updates.avatarUrl = avatarUrl;

    await firestore.collection("users").doc(user.uid).update(updates);

    res.status(200).send({ message: "Profile updated successfully.", updates });
  } catch (error) {
    console.error("Error updating user profile:", error);
    res.status(500).send({ error: "Internal Server Error." });
  }
};

/**
 * Deleta o perfil do usuário logado no Firestore.
 */
export const deleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    // OBTEMOS A REFERÊNCIA AQUI
    const firestore = admin.firestore();
    
    const user = req.user;

    await firestore.collection("users").doc(user.uid).delete();

    res.status(200).send({ message: "User profile deleted from Firestore." });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).send({ error: "Internal Server Error." });
  }
};