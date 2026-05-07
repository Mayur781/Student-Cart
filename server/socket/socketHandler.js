import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const onlineUsers = new Map(); // userId -> socketId

const socketHandler = (io) => {
  // Middleware: authenticate socket connections
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) {
        return next(new Error('Authentication error'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select('-password');
      if (!user) {
        return next(new Error('User not found'));
      }

      socket.user = user;
      next();
    } catch (error) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket) => {
    const userId = socket.user._id.toString();
    console.log(`🟢 User connected: ${socket.user.name} (${userId})`);

    // Track online status
    onlineUsers.set(userId, socket.id);
    io.emit('user_online', Array.from(onlineUsers.keys()));

    // Join a chat room
    socket.on('join_chat', (chatId) => {
      socket.join(chatId);
      console.log(`📝 ${socket.user.name} joined chat: ${chatId}`);
    });

    // Leave a chat room
    socket.on('leave_chat', (chatId) => {
      socket.leave(chatId);
    });

    // Send message
    socket.on('send_message', (data) => {
      const { chatId, message } = data;
      // Broadcast to everyone in the chat room except sender
      socket.to(chatId).emit('receive_message', {
        chatId,
        message,
      });
    });

    // Typing indicators
    socket.on('typing', (chatId) => {
      socket.to(chatId).emit('typing', {
        chatId,
        userId,
        userName: socket.user.name,
      });
    });

    socket.on('stop_typing', (chatId) => {
      socket.to(chatId).emit('stop_typing', {
        chatId,
        userId,
      });
    });

    // Disconnect
    socket.on('disconnect', () => {
      console.log(`🔴 User disconnected: ${socket.user.name}`);
      onlineUsers.delete(userId);
      io.emit('user_online', Array.from(onlineUsers.keys()));
    });
  });
};

export default socketHandler;
