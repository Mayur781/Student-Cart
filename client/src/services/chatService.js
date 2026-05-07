import api from './api';

export const createChat = (sellerId, bookId) =>
  api.post('/chats', { sellerId, bookId });
export const getMyChats = () => api.get('/chats');
export const getMessages = (chatId) => api.get(`/chats/${chatId}/messages`);
export const sendMessage = (chatId, text) =>
  api.post(`/chats/${chatId}/messages`, { text });
