"use client";

import { useState, useRef, useEffect } from "react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: string, content: string }[]>([
    { role: "assistant", content: "Hello! I am JanSevak AI. How can I help you with government schemes today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMessage] })
      });

      if (!response.ok) throw new Error("Failed to fetch response");

      const data = await response.json();
      setMessages(prev => [...prev, data]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I am having trouble connecting to the server. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
        {!isOpen && (
          <div className="hidden md:block glass-card p-4 rounded-xl shadow-xl border-primary/20 max-w-xs mb-2">
            <p className="text-label-md text-on-surface">&quot;Hi! I&apos;m JanSevak AI. Need help?&quot;</p>
          </div>
        )}
        
        {isOpen && (
          <div className="bg-surface border border-outline-variant rounded-2xl shadow-2xl w-80 sm:w-96 h-[500px] flex flex-col overflow-hidden mb-4">
            <div className="bg-primary text-on-primary p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined">smart_toy</span>
                <span className="font-headline-md text-label-lg font-bold">JanSevak AI</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:text-primary-container transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface-container-low">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] p-3 rounded-xl text-sm ${msg.role === "user" ? "bg-primary text-on-primary rounded-tr-none" : "bg-white border border-outline-variant text-on-surface rounded-tl-none shadow-sm"}`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-outline-variant p-3 rounded-xl rounded-tl-none shadow-sm flex gap-1">
                    <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            
            <div className="p-3 bg-surface border-t border-outline-variant">
              <form 
                onSubmit={(e) => { e.preventDefault(); sendMessage(); }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-surface-container border border-outline-variant rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <button 
                  type="submit" 
                  disabled={isLoading || !input.trim()}
                  className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-xl">send</span>
                </button>
              </form>
            </div>
          </div>
        )}
        
        {!isOpen && (
          <button 
            onClick={() => setIsOpen(true)}
            className="w-16 h-16 rounded-full gradient-ai-glow flex items-center justify-center text-white shadow-2xl ai-active-pulse transition-transform active:scale-90"
          >
            <span className="material-symbols-outlined text-3xl">smart_toy</span>
          </button>
        )}
      </div>
    </>
  );
}
