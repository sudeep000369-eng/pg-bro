import React, { useState, useEffect, useRef } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getMyConversations, getConversation, sendMessage } from '../../utils/api';
import { timeAgo } from '../../utils/helpers';
import toast from 'react-hot-toast';
import io from 'socket.io-client';
import './ChatPage.css';

export default function ChatPage() {
  const { userId } = useParams();
  const location = useLocation();
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [activeConv, setActiveConv] = useState(null);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    socketRef.current = io('http://localhost:5000');
    socketRef.current.emit('user_connected', user._id);
    socketRef.current.on('receive_message', (msg) => {
      if (activeConv && (msg.sender === activeConv._id || msg.recipient === activeConv._id)) {
        setMessages(prev => [...prev, msg]);
      }
    });
    return () => socketRef.current?.disconnect();
  }, [user._id, activeConv]);

  useEffect(() => {
    getMyConversations()
      .then(({ data }) => {
        setConversations(data);
        if (userId) {
          const existing = data.find(c => c.other._id === userId);
          if (existing) openConversation(existing.other);
          else if (location.state?.property) {
            openConversation({ _id: userId, name: 'Owner', avatar: '' });
          }
        }
      })
      .finally(() => setLoading(false));
  }, [userId]);

  const openConversation = async (other) => {
    setActiveConv(other);
    try {
      const { data } = await getConversation(other._id);
      setMessages(data);
    } catch { toast.error('Failed to load messages'); }
  };

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim() || !activeConv) return;
    setSending(true);
    try {
      const { data } = await sendMessage({ recipientId: activeConv._id, content: text, propertyId: location.state?.property?._id });
      setMessages(prev => [...prev, data]);
      socketRef.current?.emit('send_message', { ...data, recipientId: activeConv._id });
      setText('');
    } catch { toast.error('Send failed'); }
    finally { setSending(false); }
  };

  if (loading) return <div className="loading"><div className="spinner" /></div>;

  return (
    <div className="chat-page">
      {/* Sidebar */}
      <div className="chat-sidebar">
        <div className="chat-sidebar-header">
          <h2>💬 Messages</h2>
          <span className="chat-count">{conversations.length}</span>
        </div>
        {conversations.length === 0 ? (
          <div className="chat-empty-sidebar">
            <p>No conversations yet</p>
            <small>Browse properties and contact owners to start chatting</small>
          </div>
        ) : (
          conversations.map(conv => (
            <div key={conv.conversationId} className={`conv-item ${activeConv?._id === conv.other._id ? 'active' : ''}`}
              onClick={() => openConversation(conv.other)}>
              <div className="conv-avatar">{conv.other.name?.[0]}</div>
              <div className="conv-info">
                <div className="conv-name">{conv.other.name}</div>
                <div className="conv-last">{conv.lastMessage?.content?.slice(0, 40)}...</div>
                {conv.property && <div className="conv-prop">🏠 {conv.property.title}</div>}
              </div>
              <div className="conv-meta">
                <div className="conv-time">{timeAgo(conv.lastMessage?.createdAt)}</div>
                {conv.unreadCount > 0 && <div className="unread-badge">{conv.unreadCount}</div>}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Chat Area */}
      <div className="chat-main">
        {activeConv ? (
          <>
            <div className="chat-header">
              <div className="chat-header-avatar">{activeConv.name?.[0]}</div>
              <div>
                <div className="chat-header-name">{activeConv.name}</div>
                {location.state?.property && (
                  <div className="chat-header-prop">Re: {location.state.property.title}</div>
                )}
              </div>
            </div>

            <div className="messages-area">
              {messages.length === 0 && (
                <div className="msg-empty">
                  <p>Start the conversation</p>
                  {location.state?.property && (
                    <button className="quick-msg" onClick={() => setText(`Hi, I'm interested in "${location.state.property.title}". Is it still available?`)}>
                      💬 Hi, is this property still available?
                    </button>
                  )}
                </div>
              )}
              {messages.map((msg, i) => {
                const isMine = msg.sender?._id === user._id || msg.sender === user._id;
                return (
                  <div key={i} className={`msg-bubble-wrap ${isMine ? 'mine' : 'theirs'}`}>
                    <div className={`msg-bubble ${isMine ? 'mine' : 'theirs'}`}>
                      <p>{msg.content}</p>
                      <span className="msg-time">{timeAgo(msg.createdAt)}</span>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            <form className="chat-input-form" onSubmit={handleSend}>
              <input className="chat-input form-control" placeholder="Type a message..." value={text}
                onChange={e => setText(e.target.value)} />
              <button className="btn btn-primary" type="submit" disabled={sending || !text.trim()}>
                {sending ? '...' : '➤'}
              </button>
            </form>
          </>
        ) : (
          <div className="chat-placeholder">
            <div className="chat-placeholder-icon">💬</div>
            <h3>Select a conversation</h3>
            <p>Choose a chat from the sidebar or contact an owner from a property page</p>
          </div>
        )}
      </div>
    </div>
  );
}
