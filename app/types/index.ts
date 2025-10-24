/**
 * @file index.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * TypeScript types for FreeChatium app.
 *
 * @since 2025-10-24
 * @updated 2025-10-24
 */
// ---------- TYPES
/**
 * Represents an AI model available for chat conversations
 * @typedef {Object} AIModel
 * @property {string} id - Unique identifier for the model
 * @property {string} name - Display name of the model
 * @property {string} provider - Company or organization that provides the model
 * @property {string} description - Brief explanation of the model's capabilities and purpose
 */
export type AIModel = {
  id: string;
  name: string;
  provider: string;
  description: string;
};

/**
 * Represents a single message in a chat conversation
 * @typedef {Object} Message
 * @property {string} id - Unique identifier for the message
 * @property {'user' | 'assistant' | 'system'} role - The role of the message sender
 * @property {string} content - The actual text content of the message
 * @property {Date} createdAt - Timestamp when the message was created
 */
export type Message = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  createdAt: Date;
};

/**
 * Represents a complete chat conversation
 * @typedef {Object} Chat
 * @property {string} id - Unique identifier for the chat
 * @property {string} title - Display title of the chat conversation
 * @property {string} model - ID of the AI model used for this chat
 * @property {Message[]} messages - Array of messages in the conversation
 * @property {Date} createdAt - Timestamp when the chat was created
 * @property {Date} updatedAt - Timestamp when the chat was last modified
 */
export type Chat = {
  id: string;
  title: string;
  model: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
};
