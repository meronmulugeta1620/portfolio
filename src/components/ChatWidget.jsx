import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleChat, addChatMessage, setTyping } from '../redux/chatSlice';
import { incrementChatInteractions } from '../redux/portfolioSlice';
import { MessageSquare, X, Send, Bot } from 'lucide-react';

export default function ChatWidget() {
  const dispatch = useDispatch();
  const chatMessagesEndRef = useRef(null);
  const { isOpen, messages, isTyping } = useSelector((state) => state.chat);
  const skills = useSelector((state) => state.portfolio.skills);
  const projects = useSelector((state) => state.portfolio.projects);
  const experiences = useSelector((state) => state.portfolio.experiences);
  const theme = useSelector((state) => state.theme.current);

  const [inputMsg, setInputMsg] = useState('');

  // Scroll to bottom whenever messages or typing state changes
  useEffect(() => {
    chatMessagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const suggestions = [
    { label: "Core Skills?", query: "What are your core skills?" },
    { label: "Latest Projects?", query: "Show me your featured projects." },
    { label: "Are you hiring?", query: "Are you open to contract or full-time roles?" }
  ];

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // 1. Add user message
    dispatch(addChatMessage({ sender: 'user', text }));
    dispatch(incrementChatInteractions());
    
    // 2. Set typing simulator
    dispatch(setTyping(true));

    // 3. Generate response based on user input keywords
    setTimeout(() => {
      const lower = text.toLowerCase();
      let reply = "";

      if (lower.includes('skill') || lower.includes('technology') || lower.includes('stack')) {
        reply = `Hello Meron! I specialize in these technologies: ${skills.slice(0, 6).join(', ')}, and more! You can explore the full list in the Skills section.`;
      } else if (lower.includes('project') || lower.includes('work') || lower.includes('build')) {
        const projNames = projects.map(p => `"${p.title}"`).join(', ');
        reply = `Hello Meron! Here are some of my active projects: ${projNames}. Click 'Projects' in the nav to view demos and code!`;
      } else if (lower.includes('hire') || lower.includes('job') || lower.includes('position') || lower.includes('internship')) {
        const activeJob = experiences[0] ? `as ${experiences[0].role} at ${experiences[0].company}` : 'open for opportunities';
        reply = `Hello Meron! I am a Frontend Developer currently working ${activeJob}. I'm open to new opportunities! Drop me an email at meronmulugeta684@gmail.com or reach me on Telegram at t.me/Merina_005.`;
      } else if (lower.includes('contact') || lower.includes('email') || lower.includes('reach')) {
        reply = `Hello Meron! You can reach me at meronmulugeta684@gmail.com or on Telegram at t.me/Merina_005. I'd love to connect!`;
      } else {
        reply = `Hello Meron! I am your personal portfolio assistant. I can tell you about my skills, projects, or how to get in touch. Feel free to ask anything or leave a direct note on the Contact page!`;
      }

      dispatch(addChatMessage({ sender: 'bot', text: reply }));
      dispatch(setTyping(false));
    }, 1200);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (inputMsg.trim()) {
      handleSendMessage(inputMsg);
      setInputMsg('');
    }
  };

  return (
    <div className="chat-widget">
      {/* Floating Trigger Button */}
      <button className="chat-trigger" onClick={() => dispatch(toggleChat())} title="Chat with Assistant">
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          {/* Header */}
          <div className="chat-header">
            <div className="chat-header-title">
              <Bot size={18} color="var(--accent)" />
              <span>Meron's Assistant</span>
              <span className="live-pulse" style={{ width: '6px', height: '6px' }}></span>
            </div>
            <button 
              onClick={() => dispatch(toggleChat())}
              style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="chat-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-msg ${msg.sender === 'bot' ? 'chat-msg-bot' : 'chat-msg-user'}`}>
                <div>{msg.text}</div>
                <div className="chat-timestamp">{msg.timestamp}</div>
              </div>
            ))}
            {isTyping && (
              <div className="chat-typing">
                Meron's Assistant is typing...
              </div>
            )}
            <div ref={chatMessagesEndRef} />
          </div>

          {/* Suggestions Pill Links */}
          <div className="chat-suggestions">
            {suggestions.map((sug) => (
              <button 
                key={sug.label} 
                className="suggestion-btn" 
                onClick={() => handleSendMessage(sug.query)}
                disabled={isTyping}
              >
                {sug.label}
              </button>
            ))}
          </div>

          {/* Form Input Area */}
          <form onSubmit={handleFormSubmit} className="chat-input-area">
            <input
              type="text"
              className="input chat-input"
              placeholder="Ask me something..."
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              disabled={isTyping}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '8px 12px' }} disabled={isTyping}>
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
