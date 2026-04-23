/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ChatSection from './components/ChatSection';
import ResultSection from './components/ResultSection';
import { getWeekendRecommendation } from './services/geminiService';
import { Message, WeekendPlan, AppState } from './types';

export default function App() {
  const [appState, setAppState] = useState<AppState>('CHAT');
  const [messages, setMessages] = useState<Message[]>([]);
  const [recommendation, setRecommendation] = useState<WeekendPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSendMessage = (content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleAnalyze = async () => {
    if (messages.length === 0) return;
    
    setAppState('ANALYZING');
    setError(null);

    const chatHistory = messages
      .filter(m => m.role === 'user')
      .map(m => m.content)
      .join('\n');

    try {
      const plan = await getWeekendRecommendation(chatHistory);
      setRecommendation(plan);
      setAppState('RESULT');
    } catch (err) {
      console.error(err);
      setError('추천을 생성하는 중 오류가 발생했습니다. 다시 시도해주세요.');
      setAppState('CHAT');
    }
  };

  const handleReset = () => {
    setMessages([]);
    setRecommendation(null);
    setAppState('CHAT');
  };

  return (
    <div className={`h-screen w-full transition-colors duration-1000 ${appState === 'RESULT' ? 'bg-light-bg' : 'bg-dark-bg'}`}>
      <AnimatePresence mode="wait">
        {appState === 'CHAT' && (
          <motion.div
            key="chat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full"
          >
            <ChatSection 
              messages={messages} 
              onSendMessage={handleSendMessage} 
              onAnalyze={handleAnalyze}
              isAnalyzing={appState === 'ANALYZING'}
            />
            {error && (
              <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded-full text-sm font-bold shadow-2xl z-50 animate-bounce">
                {error}
              </div>
            )}
          </motion.div>
        )}

        {appState === 'ANALYZING' && (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full flex flex-col items-center justify-center bg-dark-bg text-dark-ink p-6 text-center"
          >
            <div className="relative w-24 h-24 mb-8">
              <motion.div 
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                  borderRadius: ["20%", "50%", "20%"]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full border-2 border-accent-blue"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-ping" />
              </div>
            </div>
            <h2 className="text-2xl font-sans font-bold mb-2 tracking-tight">감정을 분석하여 최적의 휴식을 설계 중입니다...</h2>
            <p className="text-[10px] uppercase tracking-[0.4em] opacity-40 font-sans">Recoding your silence</p>
          </motion.div>
        )}

        {appState === 'RESULT' && recommendation && (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full"
          >
            <ResultSection plan={recommendation} onReset={handleReset} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
