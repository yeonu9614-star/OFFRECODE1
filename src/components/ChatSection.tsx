import { useState, useRef, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, MessageCircle, Info } from 'lucide-react';
import { Message } from '../types';

interface ChatSectionProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

export default function ChatSection({ messages, onSendMessage, onAnalyze, isAnalyzing }: ChatSectionProps) {
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onSendMessage(inputValue);
    setInputValue('');
  };

  return (
    <div className="flex flex-col h-full bg-dark-bg text-dark-ink max-w-4xl mx-auto w-full relative font-sans">
      {/* Header */}
      <header className="p-8 flex justify-between items-center bg-dark-bg/80 backdrop-blur-md sticky top-0 z-10 border-b border-border-dark font-sans">
        <h1 className="text-2xl font-black tracking-tighter">OFF.RECODE</h1>
        <div className="flex items-center gap-4">
          <div className="px-3 py-1 bg-white/10 rounded-full text-[10px] uppercase tracking-widest text-white/50 font-sans">Emotional Buffer Phase</div>
        </div>
      </header>

      {/* Intro */}
      {messages.length === 0 && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-8 space-y-4"
        >
          <div className="flex flex-col items-start space-y-2">
            <p className="text-[11px] font-medium text-white/20 uppercase tracking-widest">
              Recode Agent
            </p>
            <div className="p-6 rounded-2xl border bg-accent-blue/10 border-accent-blue/20 rounded-tl-none text-white/90 shadow-lg shadow-accent-blue/5">
              <h2 className="text-2xl font-bold font-sans leading-tight">
                오늘은 어떤 하루였나요?
              </h2>
              <p className="text-sm opacity-60 font-medium mt-3 leading-relaxed font-sans">
                무기력함, 짜증, 무심코 지나친 작은 슬픔까지.<br />
                텅 빈 마음을 이곳에 채워주세요.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-8 space-y-10 pb-40"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} space-y-2`}>
                <p className="text-[11px] font-medium text-white/20 uppercase tracking-widest">
                  {msg.role === 'user' ? 'Me' : 'Recode Agent'} — {idx + 1}
                </p>
                <div className={`p-5 rounded-2xl border ${
                  msg.role === 'user' 
                    ? 'bg-white/5 border-white/10 rounded-tr-none' 
                    : 'bg-accent-blue/10 border-accent-blue/20 rounded-tl-none font-sans text-white/90'
                }`}>
                  <p className="text-[15px] leading-relaxed font-sans">
                    {msg.content}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isAnalyzing && (
          <div className="flex items-center gap-3 pt-4 font-sans">
            <div className="w-2 h-2 bg-accent-blue rounded-full animate-pulse" />
            <p className="text-xs text-accent-blue font-bold">감정을 분석하여 가장 완벽한 쉼을 설계하는 중입니다...</p>
          </div>
        )}
      </div>

      {/* Input Overlay */}
      <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-dark-bg via-dark-bg/95 to-transparent z-20">
        <div className="relative group max-w-2xl mx-auto">
          <div className="flex justify-center mb-4 relative z-30">
            <button 
              onClick={onAnalyze}
              disabled={messages.length < 1 || isAnalyzing}
              className="group flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full text-xs font-bold tracking-widest hover:bg-accent-blue hover:text-white transition-all disabled:opacity-20 cursor-pointer shadow-xl shadow-accent-blue/10 active:scale-95"
            >
              <Sparkles size={14} className={isAnalyzing ? "animate-spin" : ""} />
              {isAnalyzing ? "분석 중..." : "감정 분석하기"}
            </button>
          </div>
          <div className="absolute inset-0 bg-accent-blue/10 blur-3xl rounded-full opacity-50 pointer-events-none"></div>
          <form onSubmit={handleSubmit} className="relative z-30 bg-white/5 border border-border-dark p-6 rounded-[2rem] flex items-center justify-between transition-all group-focus-within:border-accent-blue/50">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="오늘 하루, 당신의 마음은 어떤가요?"
              className="flex-1 bg-transparent text-white placeholder:text-white/20 focus:outline-none text-base font-light"
            />
            <button 
              type="submit"
              className="w-10 h-10 bg-white/5 group-focus-within:bg-accent-blue text-white rounded-full flex items-center justify-center transition-all hover:scale-110 cursor-pointer"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
