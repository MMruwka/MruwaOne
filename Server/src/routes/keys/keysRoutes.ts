import { Router } from "express";
import { requireAuth } from "../../middleware/authMiddleware.ts";
import { handleDeleteKey, handleGetKeys, handleSaveKey } from "../../controllers/keysController.ts";

const keysRoutes = Router()

keysRoutes.post("/",requireAuth,handleSaveKey)
keysRoutes.get("{/:keyid}",requireAuth, handleGetKeys);
keysRoutes.delete("/:keyid", requireAuth, handleDeleteKey);

export default keysRoutes