import { StreamChat } from "stream-chat";
import { StreamClient } from "@stream-io/node-sdk";
import { ENV } from "../config/env.js";
import { logger } from "../config/logger.js";

const apiKey = ENV.STREAM_API_KEY;
const apiSecret = ENV.STREAM_API_SECRET;

const hasStreamCredentials = Boolean(apiKey && apiSecret);

let chatClientInstance = null;
let streamClientInstance = null;

if (hasStreamCredentials) {
  try {
    chatClientInstance = StreamChat.getInstance(apiKey, apiSecret);
    streamClientInstance = new StreamClient(apiKey, apiSecret);
  } catch (error) {
    logger.error("Failed to initialize Stream clients", error);
  }
} else {
  logger.warn("⚠️ STREAM_API_KEY or STREAM_API_SECRET is missing. Stream video/chat features disabled in this environment.");

  // Safe fallback mock so calls don't throw syntax or null pointer errors
  chatClientInstance = {
    createToken: (userId) => `mock_token_for_${userId}`,
    channel: () => ({
      create: async () => ({}),
      addMembers: async () => ({}),
      delete: async () => ({}),
    }),
    upsertUser: async () => ({}),
    deleteUser: async () => ({}),
  };

  streamClientInstance = {
    video: {
      call: () => ({
        getOrCreate: async () => ({}),
        delete: async () => ({}),
      }),
    },
  };
}

export const chatClient = chatClientInstance;
export const streamClient = streamClientInstance;
export const isStreamAvailable = () => hasStreamCredentials;

export const upsertStreamUser = async (userData) => {
  if (!hasStreamCredentials) return;
  try {
    await chatClient.upsertUser(userData);
    logger.debug("Stream user upserted successfully", userData);
  } catch (error) {
    logger.error("Error upserting Stream user", error);
  }
};

export const deleteStreamUser = async (userId) => {
  if (!hasStreamCredentials) return;
  try {
    await chatClient.deleteUser(userId);
    logger.debug("Stream user deleted successfully", { userId });
  } catch (error) {
    logger.error("Error deleting Stream user", error);
  }
};
