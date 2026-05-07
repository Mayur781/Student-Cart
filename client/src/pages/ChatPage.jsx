import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, ArrowLeft, MessageCircle } from 'lucide-react';
import Loader from '../components/common/Loader';
import { getMyChats, getMessages, sendMessage } from '../services/chatService';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { timeAgo, getDefaultAvatar, formatPrice } from '../utils/helpers';

const ChatPage = () => {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { socket } = useSocket();
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [msgLoading, setMsgLoading] = useState(false);
  const [typing, setTyping] = useState(null);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => { fetchChats(); }, []);

  useEffect(() => {
    if (!socket) return;
    socket.on('receive_message', ({ chatId, message }) => {
      if (activeChat?._id === chatId) {
        setMessages(prev => [...prev, message]);
      }
      setChats(prev => prev.map(c => c._id === chatId ? { ...c, lastMessage: { text: message.text, sender: message.sender._id || message.sender, createdAt: message.createdAt } } : c));
    });
    socket.on('typing', ({ chatId, userName }) => { if (activeChat?._id === chatId) setTyping(userName); });
    socket.on('stop_typing', ({ chatId }) => { if (activeChat?._id === chatId) setTyping(null); });
    return () => { socket.off('receive_message'); socket.off('typing'); socket.off('stop_typing'); };
  }, [socket, activeChat]);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const fetchChats = async () => {
    try {
      const { data } = await getMyChats();
      setChats(data.chats);
      const activeId = searchParams.get('active');
      if (activeId) { const c = data.chats.find(ch => ch._id === activeId); if (c) openChat(c); }
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const openChat = async (chat) => {
    setActiveChat(chat);
    setMsgLoading(true);
    socket?.emit('join_chat', chat._id);
    try { const { data } = await getMessages(chat._id); setMessages(data.messages); }
    catch (e) { console.error(e); }
    finally { setMsgLoading(false); }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeChat) return;
    const text = newMessage.trim();
    setNewMessage('');
    try {
      const { data } = await sendMessage(activeChat._id, text);
      setMessages(prev => [...prev, data.message]);
      socket?.emit('send_message', { chatId: activeChat._id, message: data.message });
      socket?.emit('stop_typing', activeChat._id);
      setChats(prev => prev.map(c => c._id === activeChat._id ? { ...c, lastMessage: { text, sender: user._id, createdAt: new Date() } } : c));
    } catch (e) { console.error(e); }
  };

  const handleTyping = () => {
    socket?.emit('typing', activeChat._id);
    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => socket?.emit('stop_typing', activeChat._id), 2000);
  };

  const getOtherUser = (chat) => chat.participants.find(p => p._id !== user._id);

  if (loading) return <div className="flex justify-center items-center min-h-[60vh]"><Loader size="lg" text="Loading chats..." /></div>;

  return (
    <div className="h-[calc(100vh-4rem)] flex">
      {/* Chat List Sidebar */}
      <div className={`${activeChat ? 'hidden md:flex' : 'flex'} flex-col w-full md:w-80 lg:w-96 border-r border-dark-800`}>
        <div className="p-4 border-b border-dark-800">
          <h1 className="text-xl font-heading font-bold text-white flex items-center gap-2"><MessageCircle className="w-5 h-5 text-primary-400" /> Messages</h1>
        </div>
        <div className="flex-1 overflow-y-auto">
          {chats.length === 0 ? (
            <div className="text-center py-16 px-4"><MessageCircle className="w-12 h-12 text-dark-600 mx-auto mb-3" /><p className="text-dark-400">No conversations yet</p><p className="text-dark-500 text-sm mt-1">Start by browsing books and chatting with sellers</p></div>
          ) : chats.map(chat => {
            const other = getOtherUser(chat);
            return (
              <button key={chat._id} onClick={() => openChat(chat)} className={`w-full p-4 flex gap-3 hover:bg-dark-800/50 transition-colors text-left border-b border-dark-800/50 ${activeChat?._id === chat._id ? 'bg-dark-800/70 border-l-2 border-l-primary-500' : ''}`}>
                <div className="w-11 h-11 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {other?.avatar ? <img src={other.avatar} alt="" className="w-full h-full rounded-full object-cover" /> : getDefaultAvatar(other?.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-medium text-white truncate">{other?.name}</p>
                    <span className="text-xs text-dark-500">{chat.lastMessage?.createdAt ? timeAgo(chat.lastMessage.createdAt) : ''}</span>
                  </div>
                  <p className="text-xs text-dark-400 truncate">{chat.book?.title}</p>
                  <p className="text-xs text-dark-500 truncate mt-0.5">{chat.lastMessage?.text || 'No messages yet'}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat Window */}
      <div className={`${activeChat ? 'flex' : 'hidden md:flex'} flex-col flex-1`}>
        {activeChat ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-dark-800 flex items-center gap-3">
              <button onClick={() => setActiveChat(null)} className="md:hidden p-1"><ArrowLeft className="w-5 h-5 text-dark-400" /></button>
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {getDefaultAvatar(getOtherUser(activeChat)?.name)}
              </div>
              <div className="flex-1">
                <p className="font-medium text-white text-sm">{getOtherUser(activeChat)?.name}</p>
                <p className="text-xs text-dark-400">{activeChat.book?.title} • {activeChat.book?.price ? formatPrice(activeChat.book.price) : ''}</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {msgLoading ? <div className="flex justify-center py-10"><Loader text="Loading messages..." /></div> : messages.map((msg, i) => {
                const isMine = String(msg.sender?._id || msg.sender) === String(user?._id);
                return (
                  <motion.div key={msg._id || i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${isMine ? 'bg-primary-600 text-white rounded-br-md' : 'bg-dark-800 text-dark-200 rounded-bl-md'}`}>
                      <p>{msg.text}</p>
                      <p className={`text-[10px] mt-1 ${isMine ? 'text-primary-200' : 'text-dark-500'}`}>{timeAgo(msg.createdAt)}</p>
                    </div>
                  </motion.div>
                );
              })}
              {typing && <div className="flex justify-start"><div className="bg-dark-800 px-4 py-2 rounded-2xl rounded-bl-md text-sm text-dark-400 italic">{typing} is typing...</div></div>}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 border-t border-dark-800 flex gap-2">
              <input className="input-field flex-1" placeholder="Type a message..." value={newMessage} onChange={e => { setNewMessage(e.target.value); handleTyping(); }} id="chat-input" />
              <button type="submit" disabled={!newMessage.trim()} className="btn-primary !px-4 !py-3" id="chat-send-btn"><Send className="w-5 h-5" /></button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center"><div className="text-center"><MessageCircle className="w-16 h-16 text-dark-700 mx-auto mb-4" /><p className="text-dark-400 font-medium">Select a conversation</p><p className="text-dark-500 text-sm mt-1">Choose from your existing chats</p></div></div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
