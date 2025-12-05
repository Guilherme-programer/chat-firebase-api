"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.leaveRoom = exports.joinRoom = exports.getRooms = exports.createRoom = void 0;
const admin = __importStar(require("firebase-admin"));
// REMOVEMOS: const firestore = admin.firestore();
// --- Funções do Controller ---
/**
 * Cria uma nova sala de chat.
 */
const createRoom = async (req, res) => {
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
    }
    catch (error) {
        console.error("Error creating room:", error);
        res.status(500).send({ error: "Internal Server Error." });
    }
};
exports.createRoom = createRoom;
/**
 * Lista todas as salas públicas.
 */
const getRooms = async (req, res) => {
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
    }
    catch (error) {
        console.error("Error getting rooms:", error);
        res.status(500).send({ error: "Internal Server Error." });
    }
};
exports.getRooms = getRooms;
/**
 * Adiciona o usuário a uma sala.
 */
const joinRoom = async (req, res) => {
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
    }
    catch (error) {
        console.error("Error joining room:", error);
        res.status(500).send({ error: error.message || "Internal Server Error." });
    }
};
exports.joinRoom = joinRoom;
/**
 * Remove o usuário de uma sala.
 */
const leaveRoom = async (req, res) => {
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
    }
    catch (error) {
        console.error("Error leaving room:", error);
        res.status(500).send({ error: "Internal Server Error." });
    }
};
exports.leaveRoom = leaveRoom;
//# sourceMappingURL=rooms.controller.js.map