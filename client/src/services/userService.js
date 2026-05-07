import api from './api';

export const getProfile = () => api.get('/users/profile');
export const updateProfile = (formData) =>
  api.put('/users/profile', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
export const getWishlist = () => api.get('/users/wishlist');
export const addToWishlist = (bookId) => api.post(`/users/wishlist/${bookId}`);
export const removeFromWishlist = (bookId) => api.delete(`/users/wishlist/${bookId}`);
