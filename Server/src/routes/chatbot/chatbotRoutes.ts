import { Router, type Request, type Response } from "express";
import { handleChatRequest, handleDeleteChat, handleGetChatHistory, handleGetChats, handlePinChat, handleRenameChat, handleToggleContext, handleUploadContext } from "../../controllers/chatbotController.ts";
import { requireApiKey, requireAuth } from "../../middleware/authMiddleware.ts";

const chatBotRouter = Router()

// MUSI być nad trasą "/:chatId"!
chatBotRouter.post("/uploadContext", requireApiKey("vsCode"), handleUploadContext); // wpisz swój właściwy keyType zamiast "vscode", jeśli masz inny typ w enumie

chatBotRouter.post("/:chatId", requireAuth, handleChatRequest);
chatBotRouter.get("/:chatId/history", requireAuth, handleGetChatHistory);
chatBotRouter.get("/chats", requireAuth, handleGetChats);
chatBotRouter.patch("/:chatId", requireAuth, handleRenameChat);
chatBotRouter.delete("/:chatId", requireAuth, handleDeleteChat);
chatBotRouter.patch("/:chatId/pin", requireAuth, handlePinChat);
chatBotRouter.patch("/:chatId/toggleContext", requireAuth, handleToggleContext);

export default chatBotRouter