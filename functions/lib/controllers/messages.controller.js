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
exports.getHistory = exports.sendMessage = void 0;
const admin = __importStar(require("firebase-admin"));
// REMOVEMOS: const db = admin.database();
// REMOVEMOS: const firestore = admin.firestore();
// --- Funções do Controller ---
/**
 * Envia uma mensagem para o Realtime Database.
 */
const sendMessage = async (req, res) => {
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
    }
    catch (error) {
        console.error("Error sending message:", error);
        res.status(500).send({ error: "Internal Server Error." });
    }
};
exports.sendMessage = sendMessage;
/**
 * Obtém o histórico de mensagens de uma sala (limitado/paginado) do Realtime Database.
 */
const getHistory = async (req, res) => {
    try {
        // OBTEMOS A REFERÊNCIA AQUI
        const db = admin.database();
        const { roomId } = req.params;
        const limit = parseInt(req.query.limit || "50");
        const endAt = req.query.endAt;
        let query = db.ref(`messages/${roomId}`).limitToLast(limit);
        if (endAt) {
            query = query.endBefore(endAt);
        }
        const snapshot = await query.once("value");
        const messages = [];
        snapshot.forEach((childSnapshot) => {
            messages.unshift({ id: childSnapshot.key, ...childSnapshot.val() });
        });
        res.status(200).send(messages);
    }
    catch (error) {
        console.error("Error getting message history:", error);
        res.status(500).send({ error: "Internal Server Error." });
    }
};
exports.getHistory = getHistory;
//# sourceMappingURL=messages.controller.js.map