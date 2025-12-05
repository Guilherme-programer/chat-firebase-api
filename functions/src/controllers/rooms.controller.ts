import { Request, Response } from "express";
import * as admin from "firebase-admin";

// REMOVEMOS: const firestore = admin.firestore();

// --- Funções do Controller ---

/**
 * Cria uma nova sala de chat.
 */
export const createRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    // OBTEMOS A REFERÊNCIA AQUI
    const firestore = admin.firestore();

    const user = req.user;
    const { name, isPrivate = false } = req.body;

    if (!name || typeof name !== 'string') {
      res.status(400).send({ error: "Room name is required and must be a string." });
      return;
    }

    const newRoomRef = firestore.collection("rooms").doc();
    const newRoomData = {
      name: name.trim(),
      creatorId: user.uid,
      isPrivate: isPrivate,
      memberCount: 1,
      members: [user.uid],
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    };

    await newRoomRef.set(newRoomData);

    res.status(201).send({ message: "Room created successfully.", roomId: newRoomRef.id, ...newRoomData });
  } catch (error) {
    console.error("Error creating room:", error);
    res.status(500).send({ error: "Internal Server Error." });
  }
};

/**
 * Lista todas as salas públicas.
 */
export const getRooms = async (req: Request, res: Response): Promise<void> => {
  try {
    // OBTEMOS A REFERÊNCIA AQUI
    const firestore = admin.firestore();
    
    const roomsSnapshot = await firestore.collection("rooms")
      .where("isPrivate", "==", false)
      .orderBy("createdAt", "desc")
      .limit(50)
      .get();

    const rooms = roomsSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.status(200).send(rooms);
  } catch (error) {
    console.error("Error getting rooms:", error);
    res.status(500).send({ error: "Internal Server Error." });
  }
};

/**
 * Adiciona o usuário a uma sala.
 */
export const joinRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    // OBTEMOS A REFERÊNCIA AQUI
    const firestore = admin.firestore();

    const user = req.user;
    const { roomId } = req.params;

    const roomRef = firestore.collection("rooms").doc(roomId);

    await firestore.runTransaction(async (t) => {
      const roomDoc = await t.get(roomRef);

      if (!roomDoc.exists) {
        throw new Error("Room not found.");
      }

      const roomData = roomDoc.data();
      const currentMembers = roomData?.members || [];

      if (!currentMembers.includes(user.uid)) {
        t.update(roomRef, {
          members: admin.firestore.FieldValue.arrayUnion(user.uid),
          memberCount: currentMembers.length + 1,
        });
      }
    });

    res.status(200).send({ message: `User joined room ${roomId} successfully.` });
  } catch (error: any) {
    console.error("Error joining room:", error);
    res.status(500).send({ error: error.message || "Internal Server Error." });
  }
};

/**
 * Remove o usuário de uma sala.
 */
export const leaveRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    // OBTEMOS A REFERÊNCIA AQUI
    const firestore = admin.firestore();

    const user = req.user;
    const { roomId } = req.params;

    const roomRef = firestore.collection("rooms").doc(roomId);

    await roomRef.update({
      members: admin.firestore.FieldValue.arrayRemove(user.uid),
      memberCount: admin.firestore.FieldValue.increment(-1),
    });

    res.status(200).send({ message: `User left room ${roomId} successfully.` });
  } catch (error) {
    console.error("Error leaving room:", error);
    res.status(500).send({ error: "Internal Server Error." });
  }
};