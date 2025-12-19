import { apiRequest } from ".";

// Connect Facebook Account
export const ConnectFacebook = async (data) =>
  apiRequest("post", "/api/socials/connect/facebook", data);

// Get Facebook Messages
export const GetFacebookMessages = async () =>
  apiRequest("get", "/api/socials/messages/facebook");

// Handle Facebook Webhook (This is typically called by Facebook, not from frontend)
export const HandleFacebookWebhook = async (data) =>
  apiRequest("post", "/api/webhooks/webhook/facebook", data);
