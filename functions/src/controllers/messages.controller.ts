import { Request, Response } from "express";
import * as admin from "firebase-admin";

// REMOVEMOS: const db = admin.database();
// REMOVEMOS: const firestore = admin.firestore();

// --- Funções do Controller ---

/**
 * Envia uma mensagem para o Realtime Database.
 */
export const sendMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    // OBTEMOS AS REFERÊNCIAS AQUI
    const db = admin.database();
    const firestore = admin.firestore();
    
    const user = req.user;
    const { roomId } = req.params;
    const { text } = req.body;

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      res.status(400).send({ error: "Message text cannot be empty." });
      return;
    }

    // 1. Verificar se a sala existe (opcional, mas recomendado)
    const roomDoc = await firestore.collection('rooms').doc(roomId).get();
    if (!roomDoc.exists) {
      res.status(404).send({ error: "Room not found in Firestore." });
      return;
    }

    // 2. Enviar a mensagem para o Realtime Database
    const newMessage = {
      text: text.trim(),
      userId: user.uid,
      username: user.name || user.email, 
      timestamp: admin.database.ServerValue.TIMESTAMP,
    };

    const messageRef = db.ref(`messages/${roomId}`).push();
    await messageRef.set(newMessage);

    res.status(201).send({ message: "Message sent successfully.", messageId: messageRef.key, ...newMessage });
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).send({ error: "Internal Server Error." });
  }
};

/**
 * Obtém o histórico de mensagens de uma sala (limitado/paginado) do Realtime Database.
 */
export const getHistory = async (req: Request, res: Response): Promise<void> => {
  try {
    // OBTEMOS A REFERÊNCIA AQUI
    const db = admin.database();

    const { roomId } = req.params;
    const limit = parseInt(req.query.limit as string || "50");
    const endAt = req.query.endAt as string;

    let query = db.ref(`messages/${roomId}`).limitToLast(limit);

    if (endAt) {
      query = query.endBefore(endAt);
    }

    const snapshot = await query.once("value");
    const messages: any[] = [];

    snapshot.forEach((childSnapshot) => {
      messages.unshift({ id: childSnapshot.key, ...childSnapshot.val() });
    });

    res.status(200).send(messages);
  } catch (error) {
    console.error("Error getting message history:", error);
    res.status(500).send({ error: "Internal Server Error." });
  }
};