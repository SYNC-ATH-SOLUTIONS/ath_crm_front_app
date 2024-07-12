import { apiRequest } from ".";

export const createChatbotConfig = async (chatbotConfig) =>
  apiRequest("post", `/api/chatbots/create`, chatbotConfig);

export const updateChatbotConfig = async (id, chatbotConfig) =>
  apiRequest("put", `/api/chatbots/config/${id}`, chatbotConfig);

export const deleteChatbotConfig = async (id) =>
  apiRequest("delete", `/api/chatbots/config/${id}`);

export const getAllChatbotConfigs = async () =>
  apiRequest("get", `/api/chatbots/config`);

export const getChatbotConfigById = async (id) =>
  apiRequest("get", `/api/chatbots/config/${id}`);

export const ChatBotInteract = async ({ sessionId, message }) =>
  apiRequest("post", `/api/chatbots/interact`, { sessionId, message });

export const generateChatbotScript = async (projectId) =>
  apiRequest("post", `/api/chatbots/generate-script`, { projectId });

export const fetchChatbotScript = async (projectId) =>
  apiRequest("get", `/api/chatbots/script/${projectId}`);
