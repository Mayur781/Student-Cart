import Chat from '../models/Chat.js';
import Message from '../models/Message.js';

// @desc    Create or get existing chat
// @route   POST /api/chats
// @access  Private
export const createChat = async (req, res, next) => {
  try {
    const { sellerId, bookId } = req.body;
    const buyerId = req.user._id;

    if (buyerId.toString() === sellerId) {
      return res.status(400).json({
        success: false,
        message: 'You cannot chat with yourself',
      });
    }

    // Check if chat already exists for this buyer-seller-book combination
    let chat = await Chat.findOne({
      participants: { $all: [buyerId, sellerId] },
      book: bookId,
    })
      .populate('participants', 'name email college avatar')
      .populate('book', 'title images price');

    if (chat) {
      return res.json({ success: true, chat });
    }

    // Create new chat
    chat = await Chat.create({
      participants: [buyerId, sellerId],
      book: bookId,
    });

    chat = await Chat.findById(chat._id)
      .populate('participants', 'name email college avatar')
      .populate('book', 'title images price');

    res.status(201).json({ success: true, chat });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all chats for current user
// @route   GET /api/chats
// @access  Private
export const getMyChats = async (req, res, next) => {
  try {
    const chats = await Chat.find({
      participants: req.user._id,
    })
      .populate('participants', 'name email college avatar')
      .populate('book', 'title images price')
      .sort({ updatedAt: -1 });

    res.json({ success: true, chats });
  } catch (error) {
    next(error);
  }
};

// @desc    Get messages for a chat
// @route   GET /api/chats/:chatId/messages
// @access  Private
export const getMessages = async (req, res, next) => {
  try {
    const { chatId } = req.params;

    // Verify user is part of this chat
    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat not found',
      });
    }

    if (!chat.participants.includes(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this chat',
      });
    }

    // Mark unread messages as read
    await Message.updateMany(
      {
        chat: chatId,
        sender: { $ne: req.user._id },
        read: false,
      },
      { read: true }
    );

    const messages = await Message.find({ chat: chatId })
      .populate('sender', 'name avatar')
      .sort({ createdAt: 1 });

    res.json({ success: true, messages });
  } catch (error) {
    next(error);
  }
};

// @desc    Send a message
// @route   POST /api/chats/:chatId/messages
// @access  Private
export const sendMessage = async (req, res, next) => {
  try {
    const { chatId } = req.params;
    const { text } = req.body;

    // Verify user is part of this chat
    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat not found',
      });
    }

    if (!chat.participants.includes(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to send messages in this chat',
      });
    }

    const message = await Message.create({
      chat: chatId,
      sender: req.user._id,
      text,
    });

    // Update chat's last message
    chat.lastMessage = {
      text,
      sender: req.user._id,
      createdAt: message.createdAt,
    };
    await chat.save();

    await message.populate('sender', 'name avatar');

    res.status(201).json({ success: true, message });
  } catch (error) {
    next(error);
  }
};
