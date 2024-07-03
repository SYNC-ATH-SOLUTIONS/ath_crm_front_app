import { apiRequest } from ".";

// Function to set up the chatbot flow
export const setupChatbotFlow = async ({ projectId, flow }) =>
  apiRequest("post", `/api/chatbots/setup`, { projectId, flow });

// Function to interact with the chatbot
export const ChatBotInteract = async ({ projectId, message, session }) =>
  apiRequest("post", `/api/chatbots/interact`, { projectId, message, session });

// Function to get the chatbot flow
export const getChatbotFlow = async (projectId) =>
  apiRequest("get", `/api/chatbots/setup/${projectId}`);
