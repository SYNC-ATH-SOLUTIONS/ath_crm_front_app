const { apiRequest } = require(".");

// Create a chatroom with avatar upload
export const CreateChatroom = async (payload) =>
  apiRequest("post", "/api/chatrooms/create-chatroom", payload);

// Get chatrooms by ChatRoomId
export const GetChatRoomById = async (chatRoomId) =>
  apiRequest("post", `/api/chatrooms//get-chatroom-by-id/${chatRoomId}`, {
    chatRoomId,
  });

// Get all chatrooms by project
export const GetChatrooms = async (projectId) =>
  apiRequest("post", "/api/chatrooms/get-chatrooms", { projectId });


// Delete a chatroom
export const DeleteChatroom = async (chatroomId) =>
  apiRequest("post", "/api/chatrooms/delete-chatroom", { chatroomId });

  // Join chatroom
  export const JoinChatRoom = async (chatRoomId, data) =>
  apiRequest("post", `/api/chatrooms/join-room/${chatRoomId}`, data);

