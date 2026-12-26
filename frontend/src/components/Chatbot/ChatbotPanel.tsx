import React, { useState, useRef, useEffect } from 'react';
import { X, Send, User } from 'lucide-react';
import { useChat } from '../../hooks/useChat';
import { format } from 'date-fns';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';

const ChatbotPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  useLockBodyScroll(isOpen);
  const [inputValue, setInputValue] = useState('');
  const { messages, isLoading, sendMessage } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-chatbot', handleOpen);
    return () => window.removeEventListener('open-chatbot', handleOpen);
  }, []);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;
    
    sendMessage(inputValue.trim());
    setInputValue('');
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="chatbot-floating-btn fixed rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 z-50 flex items-center justify-center group p-0 border-2 border-amber-300 ring-4 ring-primary/20 bg-white animate-bounce-slow"
          title="Trò chuyện cùng Trợ lý AI"
        >

          {/* Container ảnh được bo tròn và ẩn phần tràn */}
          <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center">
            <img 
              src="/ai-robot.jpg?v=gold" 
              alt="Trợ lý AI" 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" 
            />
          </div>
          {/* Chấm tròn báo hiệu sẵn sàng hoạt động - nằm nổi hoàn toàn không bị đè khuất */}
          <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 sm:w-4 sm:h-4 bg-green-500 border-2 border-white rounded-full shadow-md z-10 pointer-events-none"></span>
        </button>
      )}

      {/* Chat Panel */}
      <div 
        className={`fixed top-0 right-0 h-[100dvh] w-full sm:w-[400px] md:w-[420px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-primary text-white px-4 py-3 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full border border-amber-300/60 overflow-hidden shadow-sm flex-shrink-0 bg-white">
              <img src="/ai-robot.jpg?v=gold" alt="Trợ lý AI" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="font-semibold text-base leading-tight flex items-center gap-1.5">
                Trợ lý AI Dòng họ
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              </h3>
              <p className="text-xs text-white/80">Chi 2 - Phái 4 - Họ Lê Văn</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-white/20 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-4">
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div className="flex-shrink-0 mt-1">
                {msg.role === 'assistant' ? (
                  <div className="w-8 h-8 rounded-full overflow-hidden shadow-sm border border-amber-300/50 bg-white flex-shrink-0">
                    <img src="/ai-robot.jpg?v=gold" alt="AI" className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-700 shadow-sm flex-shrink-0">
                    <User size={18} />
                  </div>
                )}
              </div>
              
              <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div 
                  className={`px-4 py-2.5 rounded-2xl shadow-sm text-sm leading-relaxed break-words ${
                    msg.role === 'user' 
                      ? 'bg-primary text-white rounded-tr-sm' 
                      : 'bg-[#FEF9C3] border border-[#FDE047]/80 text-[#2C3E50] rounded-tl-sm shadow-sm'
                  }`}
                >
                  {msg.content.split('\n').map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < msg.content.split('\n').length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </div>
                <span className="text-[10px] text-gray-400 mt-1 px-1">
                  {format(msg.timestamp, 'HH:mm')}
                </span>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex gap-2 max-w-[85%]">
              <div className="flex-shrink-0 mt-1">
                <div className="w-8 h-8 rounded-full overflow-hidden shadow-sm border border-amber-300/50 bg-white flex-shrink-0">
                  <img src="/ai-robot.jpg?v=gold" alt="AI" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="bg-[#FEF9C3] border border-[#FDE047]/80 px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1">
                <div className="w-2 h-2 bg-amber-600/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-amber-600/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-amber-600/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-white border-t border-gray-200">
          <form onSubmit={handleSend} className="flex items-end gap-2">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
              placeholder="Đặt câu hỏi cho Trợ lý AI..."
              className="flex-1 max-h-32 min-h-[44px] bg-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white resize-none scrollbar-hide"
              rows={1}
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="bg-primary text-white p-3 rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
            >
              <Send size={20} />
            </button>
          </form>
          <div className="text-center mt-2 text-[10px] text-gray-400">
            AI có thể mắc sai lầm. Vui lòng kiểm tra lại thông tin quan trọng.
          </div>
        </div>
      </div>
      
      {/* Backdrop for mobile & tablet */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/25 backdrop-blur-[1px] z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default ChatbotPanel;
