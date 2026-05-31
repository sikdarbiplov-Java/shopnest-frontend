'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import api from '../../../services/api';

export default function ChatPage() {
  const router = useRouter();
  const params = useParams();
  const userId = Number(params.userId);

  const [currentUser, setCurrentUser] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [text, setText] = useState('');
  const [conversationId, setConversationId] = useState<number | null>(null);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Load user
  useEffect(() => {
    const storedUser = sessionStorage.getItem('user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  // Create conversation
  useEffect(() => {
    if (!currentUser) return;
    createConversation();
  }, [currentUser]);

  const createConversation = async () => {
    try {
      const res = await api.post('/chat/conversation', {
        customerId:
          currentUser.role === 'CUSTOMER'
            ? currentUser.id
            : userId,
        vendorId:
          currentUser.role === 'VENDOR'
            ? currentUser.id
            : userId,
      });

      setConversationId(res.data.id);
      loadMessages(res.data.id);
    } catch (err) {
      console.error(err);
    }
  };

  // Auto refresh messages
  useEffect(() => {
    if (!conversationId) return;

    const interval = setInterval(() => {
      loadMessages(conversationId);
    }, 2000);

    return () => clearInterval(interval);
  }, [conversationId]);

  const loadMessages = async (id: number) => {
    try {
      const res = await api.get(`/chat/messages/${id}`);
      setMessages(res.data);

      setTimeout(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error(err);
    }
  };

  const sendMessage = async () => {
    if (!conversationId || !text.trim()) return;

    await api.post('/chat/send', {
      conversationId,
      senderId: currentUser.id,
      receiverId: userId,
      message: text,
    });

    setText('');
    loadMessages(conversationId);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage();
    }
  };

  // Auto scroll when typing (UX improvement)
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [text]);

  // Logout
  const logout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    router.push('/login');
  };

  if (!currentUser) return <div className="p-10">Loading...</div>;

  return (
    // ✅ FIXED HEIGHT (important for mobile keyboard)
    <div className="flex flex-col h-[100dvh] bg-gray-100">

      {/* HEADER */}
      <div className="p-4 bg-white border-b flex justify-between items-center shadow-sm">
        <div className="font-semibold text-lg">Chat</div>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* MESSAGES */}
      <div className="flex-1 p-4 overflow-y-auto space-y-2">

        {messages.map((msg) => {
          const isMe = msg.senderId === currentUser.id;

          return (
            <div
              key={msg.id}
              className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`px-4 py-2 rounded-xl max-w-xs break-words shadow ${
                  isMe
                    ? 'bg-blue-500 text-white rounded-br-none'
                    : 'bg-white text-black rounded-bl-none'
                }`}
              >
                {msg.message}
              </div>
            </div>
          );
        })}

        <div ref={bottomRef}></div>
      </div>

      {/* INPUT */}
      <div className="p-3 bg-white border-t flex items-center gap-2 pb-[env(safe-area-inset-bottom)]">

        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="flex-1 border rounded-full px-4 py-2 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}