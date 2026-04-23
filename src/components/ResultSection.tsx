import { motion } from 'motion/react';
import { Calendar, Sun, Moon, Coffee, Heart, ArrowLeft, Download, Music } from 'lucide-react';
import { WeekendPlan } from '../types';

interface ResultSectionProps {
  plan: WeekendPlan;
  onReset: () => void;
}

export default function ResultSection({ plan, onReset }: ResultSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-full bg-light-bg text-light-ink p-8 md:p-16 font-sans overflow-y-auto">
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="space-y-4">
            <motion.button 
              variants={itemVariants}
              onClick={onReset}
              className="group flex items-center gap-2 text-[10px] font-black tracking-[0.2em] uppercase opacity-40 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              다시 기록하기
            </motion.button>
            <motion.div variants={itemVariants}>
              <p className="text-[11px] font-bold text-accent-orange/60 uppercase tracking-[0.2em] mb-3 font-sans">Rest Prescription</p>
              <h2 className="text-4xl md:text-5xl font-sans font-black leading-tight tracking-tight">당신을 위한<br/>주말 휴식 처방전</h2>
            </motion.div>
          </div>
          <motion.div variants={itemVariants} className="text-right">
             <h1 className="text-6xl md:text-8xl font-black tracking-tighter opacity-[0.03] absolute top-8 right-8 select-none">OFF.RECODE</h1>
             <div className="hidden md:block w-32 h-[2px] bg-accent-orange opacity-20"></div>
          </motion.div>
        </header>

        {/* Plan List */}
        <div className="flex flex-col gap-8 mb-12">
          {/* Day 1 */}
          <motion.div variants={itemVariants} className="bg-white border border-black/5 p-8 rounded-[32px] shadow-sm flex flex-col h-full font-sans">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-[10px] font-black bg-light-ink text-white px-3 py-1 rounded tracking-widest uppercase font-sans">토요일</span>
              <span className="text-[11px] font-bold text-black/30 uppercase tracking-widest font-sans">{plan.day1.focus}</span>
            </div>
            
            <div className="space-y-10 flex-1 font-sans">
              <div className="relative pl-6 border-l border-black/5">
                <Sun size={14} className="absolute -left-[7px] top-1 text-accent-orange" />
                <h3 className="text-[10px] uppercase tracking-widest font-black mb-3 opacity-30 font-sans">오전</h3>
                <p className="text-lg font-bold leading-relaxed font-sans">{plan.day1.morning}</p>
              </div>
              <div className="relative pl-6 border-l border-black/5">
                <Coffee size={14} className="absolute -left-[7px] top-1 text-accent-orange" />
                <h3 className="text-[10px] uppercase tracking-widest font-black mb-3 opacity-30 font-sans">오후</h3>
                <p className="text-lg font-bold leading-relaxed font-sans">{plan.day1.afternoon}</p>
              </div>
              <div className="relative pl-6 border-l border-black/5">
                <Moon size={14} className="absolute -left-[7px] top-1 text-accent-orange" />
                <h3 className="text-[10px] uppercase tracking-widest font-black mb-3 opacity-30 font-sans">저녁</h3>
                <p className="text-lg font-bold leading-relaxed font-sans">{plan.day1.evening}</p>
              </div>

              {/* Music Recommendation */}
              <div className="mt-8 p-6 bg-black/5 rounded-2xl flex items-center gap-4">
                <div className="w-10 h-10 bg-accent-orange/10 rounded-full flex items-center justify-center text-accent-orange">
                  <Music size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-black opacity-30 tracking-widest mb-1">Today's OST</h4>
                  <p className="text-sm font-bold">{plan.day1.song}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Day 2 */}
          <motion.div variants={itemVariants} className="bg-[#F9F5F0] border border-accent-orange/10 p-8 rounded-[32px] shadow-sm flex flex-col h-full font-sans">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-[10px] font-black bg-accent-orange text-white px-3 py-1 rounded tracking-widest uppercase font-sans">일요일</span>
              <span className="text-[11px] font-bold text-black/30 uppercase tracking-widest font-sans">{plan.day2.focus}</span>
            </div>
            
            <div className="space-y-10 flex-1 font-sans">
              <div className="relative pl-6 border-l border-black/5">
                <Sun size={14} className="absolute -left-[7px] top-1 text-accent-orange" />
                <h3 className="text-[10px] uppercase tracking-widest font-black mb-3 opacity-30 font-sans">오전</h3>
                <p className="text-lg font-bold leading-relaxed font-sans">{plan.day2.morning}</p>
              </div>
              <div className="relative pl-6 border-l border-black/5">
                <Coffee size={14} className="absolute -left-[7px] top-1 text-accent-orange" />
                <h3 className="text-[10px] uppercase tracking-widest font-black mb-3 opacity-30 font-sans">오후</h3>
                <p className="text-lg font-bold leading-relaxed font-sans">{plan.day2.afternoon}</p>
              </div>
              <div className="relative pl-6 border-l border-black/5">
                <Moon size={14} className="absolute -left-[7px] top-1 text-accent-orange" />
                <h3 className="text-[10px] uppercase tracking-widest font-black mb-3 opacity-30 font-sans">저녁</h3>
                <p className="text-lg font-bold leading-relaxed font-sans">{plan.day2.evening}</p>
              </div>

              {/* Music Recommendation */}
              <div className="mt-8 p-6 bg-accent-orange/10 rounded-2xl flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-accent-orange shadow-sm">
                  <Music size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-black opacity-30 tracking-widest mb-1">Today's OST</h4>
                  <p className="text-sm font-bold text-accent-orange">{plan.day2.song}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Burnout Score Mimic */}
        <motion.div variants={itemVariants} className="mb-12 pt-8 border-t border-black/5">
          <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-widest text-black/30 mb-4 font-sans">
             <span>Emotion Analysis</span>
             <span className="text-accent-orange">Recharge Priority High</span>
          </div>
          <div className="w-full h-[3px] bg-black/5 rounded-full overflow-hidden">
             <motion.div 
               initial={{ width: 0 }}
               animate={{ width: "85%" }}
               transition={{ duration: 1.5, ease: "easeOut" }}
               className="h-full bg-accent-orange"
             />
          </div>
        </motion.div>

        {/* Summary (Moved to bottom) */}
        <motion.section variants={itemVariants} className="mb-12 bg-white border border-black/5 p-8 rounded-[24px] shadow-sm relative overflow-hidden font-sans">
          <div className="absolute top-0 right-0 p-4 opacity-5">
             <Heart size={40} />
          </div>
          <p className="text-base md:text-lg font-sans font-medium text-center md:text-left leading-relaxed text-light-ink/70 relative z-10">
            "{plan.summary}"
          </p>
        </motion.section>

        {/* Footer Actions */}
        <motion.footer variants={itemVariants} className="flex flex-col items-center gap-8">
          <button className="w-full md:w-auto px-12 py-5 bg-light-ink text-light-bg rounded-full text-sm font-bold uppercase tracking-[0.2em] hover:opacity-90 transition-all flex items-center justify-center gap-3 cursor-pointer shadow-xl shadow-black/10">
            <Download size={18} />
            플랜 저장하기
          </button>
          <p className="text-[10px] uppercase tracking-[0.3em] font-medium opacity-20 flex items-center gap-3">
             designed for your silence — OFF.RECODE
          </p>
        </motion.footer>
      </motion.div>
    </div>
  );
}
