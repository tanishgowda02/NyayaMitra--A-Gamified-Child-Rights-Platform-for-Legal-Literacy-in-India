import React, { useState } from 'react';
import { Bot, Send, Sparkles, User } from 'lucide-react';

export default function AIBuddy() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Namaste! I am Nyaya Bot 🤖. Ask me any question about child safety, school rules, or your online privacy in simple words!' }
  ]);
  const [input, setInput] = useState('');

  const quickPrompts = [
    "What is the RTE Act?",
    "Is cyberbullying illegal in India?",
    "What is Childline 1098?"
  ];

  const handleSend = (queryText) => {
    const text = queryText || input;
    if (!text.trim()) return;

    setMessages(prev => [...prev, { sender: 'user', text }]);
    setInput('');

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { sender: 'bot', text: `Here is what the law says about "${text}": You are protected under Indian child rights framework with full entitlement to safety, dignity, and legal guidance!` }
      ]);
    }, 500);
  };

  return (
    <section id="ai-buddy" className="py-16 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <span className="text-xs font-extrabold uppercase tracking-widest text-amber-800 bg-amber-100 px-3.5 py-1 rounded-full border border-amber-300/60">
          Instant Answers
        </span>
        <h2 className="text-3xl font-bold text-slate-900 mt-3">
          Ask AI Legal Buddy
        </h2>
        <p className="text-slate-600 text-sm mt-1">
          Simplified legal advice powered by AI, tailored for young learners.
        </p>
      </div>

      <div className="bg-white border border-amber-200/80 rounded-2xl shadow-xl shadow-amber-500/5 overflow-hidden">
        {/* Warm Sunflower Header */}
        <div className="bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 px-6 py-4 text-slate-900 flex items-center gap-3 shadow-xs">
          <div className="p-2 bg-slate-900/10 rounded-full text-slate-900">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm text-slate-900">Nyaya Bot Assistant</h3>
            <p className="text-xs font-medium text-slate-800/80">Online | 24/7 Safety Guide</p>
          </div>
        </div>

        {/* Chat History */}
        <div className="p-6 h-64 overflow-y-auto space-y-4 bg-amber-50/30">
          {messages.map((msg, index) => (
            <div 
              key={index} 
              className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`p-2 rounded-full text-xs ${
                msg.sender === 'user' 
                  ? 'bg-amber-600 text-white' 
                  : 'bg-amber-400 text-slate-900'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`p-3.5 rounded-2xl text-sm max-w-md ${
                msg.sender === 'user' 
                  ? 'bg-amber-600 text-white rounded-tr-none font-medium' 
                  : 'bg-white text-slate-800 border border-amber-200/60 shadow-xs rounded-tl-none font-medium'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Prompt Chips */}
        <div className="px-6 py-2.5 bg-white border-t border-amber-100 flex flex-wrap gap-2">
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSend(prompt)}
              className="text-xs bg-amber-50 text-amber-900 font-semibold border border-amber-200 hover:bg-amber-100 px-3 py-1 rounded-full transition-colors flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3 text-amber-600" /> {prompt}
            </button>
          ))}
        </div>

        {/* Input Field */}
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="p-4 bg-white border-t border-slate-200 flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your legal question here..."
            className="flex-1 px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
          />
          <button 
            type="submit"
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-sm transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <span>Send</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}