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
exports.deleteUser = exports.updateProfile = exports.getProfile = void 0;
const admin = __importStar(require("firebase-admin"));
// REMOVEMOS: const firestore = admin.firestore();
// --- Funções do Controller ---
/**
 * Obtém o perfil do usuário logado do Firestore.
 */
const getProfile = async (req, res) => {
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
    }
    catch (error) {
        console.error("Error getting user profile:", error);
        res.status(500).send({ error: "Internal Server Error." });
    }
};
exports.getProfile = getProfile;
/**
 * Atualiza o perfil do usuário logado.
 */
const updateProfile = async (req, res) => {
    try {
        // OBTEMOS A REFERÊNCIA AQUI
        const firestore = admin.firestore();
        const user = req.user;
        const { username, avatarUrl } = req.body;
        const updates = {};
        if (username)
            updates.username = username;
        if (avatarUrl)
            updates.avatarUrl = avatarUrl;
        await firestore.collection("users").doc(user.uid).update(updates);
        res.status(200).send({ message: "Profile updated successfully.", updates });
    }
    catch (error) {
        console.error("Error updating user profile:", error);
        res.status(500).send({ error: "Internal Server Error." });
    }
};
exports.updateProfile = updateProfile;
/**
 * Deleta o perfil do usuário logado no Firestore.
 */
const deleteUser = async (req, res) => {
    try {
        // OBTEMOS A REFERÊNCIA AQUI
        const firestore = admin.firestore();
        const user = req.user;
        await firestore.collection("users").doc(user.uid).delete();
        res.status(200).send({ message: "User profile deleted from Firestore." });
    }
    catch (error) {
        console.error("Error deleting user:", error);
        res.status(500).send({ error: "Internal Server Error." });
    }
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=users.controller.js.map