import { motion } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { MessageCircle, AlertTriangle } from 'lucide-react';
import { chatWithAI } from '../services/api';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai' | 'review';
  timestamp: Date;
}

interface ChatHistory {
  id: string;
  title: string;
  date: Date;
  messages: Message[];
}

export function AIChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm Vaani, your communication coach. What would you like to work on today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatHistory[]>([
    {
      id: 'chat1',
      title: 'Interview Preparation Tips',
      date: new Date(Date.now() - 86400000 * 2),
      messages: []
    },
    {
      id: 'chat2',
      title: 'Public Speaking Practice',
      date: new Date(Date.now() - 86400000 * 5),
      messages: []
    },
    {
      id: 'chat3',
      title: 'Email Communication',
      date: new Date(Date.now() - 86400000 * 7),
      messages: []
    }
  ]);
  const [showHistory, setShowHistory] = useState(true);
  const [userMessageCount, setUserMessageCount] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);





  const handleSend = async () => {
    if (inputValue.trim()) {
      const userText = inputValue;
      const userMessage: Message = {
        id: Date.now().toString(),
        text: userText,
        sender: 'user',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, userMessage]);
      setInputValue('');
      setIsTyping(true);

      try {
        // Prepare context for AI (last 10 messages)
        const contextMessages = messages.slice(-10).map(m => ({
          role: m.sender === 'user' ? 'user' : 'assistant',
          content: m.text
        }));

        // Add current message
        contextMessages.push({ role: 'user', content: userText });

        const aiResponseText = await chatWithAI(contextMessages);

        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: aiResponseText.message || "I'm having trouble connecting right now. Please try again.",
          sender: 'ai',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiMessage]);

        // Auto-review logic: After every 5 user messages
        const newUserMessageCount = userMessageCount + 1;
        setUserMessageCount(newUserMessageCount);

        if (newUserMessageCount % 5 === 0) {
          const mockSummaryText = "🌟 **Performance Review** 🌟\n\n" +
            "You have completed 5 exchanges! Here is a summary of your communication style:\n\n" +
            "✅ **Strengths:** You are maintaining a professional tone and responding directly to the questions.\n" +
            "📈 **Improvement:** Try to use more specific examples (STAR method) to make your answers more impactful.\n" +
            "✨ **Pro Tip:** Keep your eye contact steady (simulated) and vary your pitch to keep the interviewer engaged.";

          const reviewMessage: Message = {
            id: (Date.now() + 2).toString(),
            text: mockSummaryText,
            sender: 'review',
            timestamp: new Date()
          };
          setMessages(prev => [...prev, reviewMessage]);
        }
      } catch (error: any) {
        console.error('Chat error:', error);

        let errorText = "Connection Error. Please check if backend is running.";
        if (error.message.includes('Failed to fetch')) {
          errorText = "Cannot reach backend. Is server running on port 5000?";
        } else if (error.message) {
          errorText = `Error: ${error.message}`;
        }

        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: errorText,
          sender: 'ai',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, errorMessage]);
      } finally {
        setIsTyping(false);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="h-full flex gap-4">
      {/* Main Chat Area */}
      <div className="flex-1 bg-white rounded-2xl shadow-xl flex flex-col">
        {/* Chat Header */}
        <div className="p-6 border-b border-[#301934]/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#FF7F00] to-[#9D4EDD] rounded-full flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl text-[#301934]">
                <span className="text-[#FFB300]">Vaani</span> Coach
              </h2>
              <p className="text-sm text-[#301934]/60">Practice and improve</p>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.sender === 'user' ? 'justify-end' :
                message.sender === 'review' ? 'justify-center py-4' : 'justify-start'
                }`}
            >
              <div className={`${message.sender === 'review' ? 'max-w-[90%] w-full' : 'max-w-[70%]'
                } ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                <div
                  className={`px-4 py-3 rounded-2xl ${message.sender === 'user'
                    ? 'bg-gradient-to-r from-[#FF7F00] to-[#9D4EDD] text-white shadow-md'
                    : message.sender === 'review'
                      ? 'bg-gradient-to-br from-[#FFF9C4] to-[#FFF176] text-[#301934] border-2 border-[#FFB300] shadow-xl italic'
                      : 'bg-[#F3F4F6] text-[#301934] shadow-sm'
                    }`}
                >
                  <p className="whitespace-pre-wrap">{message.text}</p>
                </div>
                {message.sender !== 'review' && (
                  <p className={`text-xs text-[#301934]/40 mt-1 ${message.sender === 'user' ? 'text-right' : 'text-left'}`}>
                    {formatTime(message.timestamp)}
                  </p>
                )}
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-[#F3F4F6] px-4 py-3 rounded-2xl">
                <div className="flex gap-1">
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                    className="w-2 h-2 bg-[#9D4EDD] rounded-full"
                  />
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                    className="w-2 h-2 bg-[#9D4EDD] rounded-full"
                  />
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                    className="w-2 h-2 bg-[#9D4EDD] rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-[#301934]/10">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              className="flex-1 px-4 py-3 rounded-xl border-2 border-[#FFB300]/30 focus:border-[#FFB300] outline-none text-[#301934]"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSend}
              className="interactive px-6 py-3 bg-gradient-to-r from-[#FF7F00] to-[#9D4EDD] text-white rounded-xl"
            >
              Send
            </motion.button>
          </div>
        </div>
      </div>

      {/* Chat History Sidebar - Now on the Right */}
      <motion.div
        initial={{ x: showHistory ? 0 : 320 }}
        animate={{ x: showHistory ? 0 : 320 }}
        className="w-80 bg-white rounded-2xl shadow-xl p-4 overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl text-[#301934]">Chat History</h3>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowHistory(!showHistory)}
            className="interactive text-2xl text-[#9D4EDD]"
          >
            {showHistory ? '✕' : '☰'}
          </motion.button>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="interactive w-full px-4 py-3 bg-gradient-to-r from-[#FF7F00] to-[#9D4EDD] text-white rounded-xl mb-4"
        >
          + New Chat
        </motion.button>

        <div className="space-y-2">
          {chatHistory.map((chat) => (
            <motion.div
              key={chat.id}
              whileHover={{ x: -5, backgroundColor: 'rgba(255, 179, 0, 0.1)' }}
              className="interactive p-3 rounded-lg cursor-pointer border border-[#301934]/10"
            >
              <p className="text-[#301934] mb-1 truncate">{chat.title}</p>
              <p className="text-xs text-[#301934]/50">{formatDate(chat.date)}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Toggle History Button (when hidden) */}
      {!showHistory && (
        <motion.button
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowHistory(true)}
          className="interactive absolute right-4 top-4 z-10 p-3 bg-white rounded-full shadow-xl text-[#9D4EDD]"
        >
          <span className="text-2xl">☰</span>
        </motion.button>
      )}
    </div>
  );
}