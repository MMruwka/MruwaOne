import apiKeysDb from "./apiKeysDb.ts";
import chatsDb from "./chatsDb.ts";
import jobsDb from "./jobsDb.js";
import messagesDb from "./messagesDb.ts";
import modelsDb from "./modelsDb.ts";
import usersDb from "./usersDb.ts";

const db = {
    chats: chatsDb,
    messages: messagesDb,
    models: modelsDb,
    users: usersDb,
    apiKeys: apiKeysDb,
    jobs: jobsDb
}

export default db