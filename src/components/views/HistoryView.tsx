import { useState, useEffect } from 'react';
import { Search, Filter, Mic, FileText, Languages, MoreVertical, ChevronRight, History } from 'lucide-react';
import { motion } from 'motion/react';
import { auth } from '../../lib/firebase';
import { subscribeToHistory } from '../../lib/db';
import { TranslationHistory } from '../../types';

export default function HistoryView() {
  const [history, setHistory] = useState<TranslationHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const unsubscribe = subscribeToHistory(user.uid, (data) => {
      setHistory(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12 pb-32"
    >
      <section className="mt-12 space-y-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-black text-primary tracking-tight">Translation Archive</h1>
          <p className="text-on-surface-variant font-medium opacity-60">Manage and revisit your universal communication history.</p>
        </div>

        <div className="glass-panel rounded-3xl p-4 flex flex-col md:flex-row gap-4 items-center glow-amethyst">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
            <input 
              className="w-full bg-transparent border-none focus:ring-0 pl-12 text-on-surface placeholder:text-outline font-bold text-lg" 
              placeholder="Search archive..." 
              type="text"
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            <button className="px-6 py-2.5 rounded-full glass-panel border-secondary text-secondary font-bold text-xs flex items-center gap-2 whitespace-nowrap shadow-lg shadow-secondary/10">
              <Filter className="w-4 h-4" />
              All Types
            </button>
            {['Text', 'Files', 'Media'].map(cat => (
               <button key={cat} className="px-6 py-2.5 rounded-full glass-panel hover:bg-white/5 text-on-surface-variant font-bold text-xs whitespace-nowrap transition-colors">
                {cat}
               </button>
            ))}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          <div className="text-center py-24 opacity-50 font-bold">Synchronizing archive...</div>
        ) : history.length === 0 ? (
          <div className="text-center py-24 opacity-50 font-bold">No translations found in your archive.</div>
        ) : (
          history.map((item) => (
            <ArchiveItem 
              key={item.id}
              title={item.fileName || (item.sourceText.length > 30 ? item.sourceText.substring(0, 30) + '...' : item.sourceText)} 
              time={new Date(item.timestamp).toLocaleString()} 
              snippet={item.translatedText}
              langs={`${item.sourceLang} → ${item.targetLang}`}
              type={item.type.charAt(0).toUpperCase() + item.type.slice(1)}
              icon={item.type === 'media' ? <Mic className="w-5 h-5" /> : item.type === 'file' ? <FileText className="w-5 h-5" /> : <Languages className="w-5 h-5" />}
            />
          ))
        )}
      </div>
    </motion.div>
  );
}

function ArchiveItem({ title, time, snippet, langs, type, icon, active }: { title: string, time: string, snippet: string, langs: string, type: string, icon: any, active?: boolean }) {
  return (
    <div className={`glass-panel p-6 md:p-8 rounded-3xl flex items-start gap-6 md:gap-8 group transition-all cursor-pointer ${active ? 'border-secondary/40 ring-1 ring-secondary/20 bg-secondary/5' : 'hover:border-secondary/50 hover:bg-white/5'}`}>
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${active ? 'bg-secondary/10 text-secondary' : 'bg-surface-container-highest text-on-surface-variant'}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-lg text-on-surface truncate pr-4">{title}</h3>
          <span className="text-[10px] uppercase tracking-widest font-black text-outline whitespace-nowrap mt-1">{time}</span>
        </div>
        <p className={`text-sm md:text-base font-medium line-clamp-2 italic opacity-80 ${active ? 'text-on-surface' : 'text-on-surface-variant'}`}>
          "{snippet}"
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="text-[10px] font-black uppercase tracking-tighter text-secondary px-3 py-1 rounded-lg bg-secondary/10 border border-secondary/20">
            {langs}
          </span>
          <span className="text-[10px] font-black uppercase tracking-tighter text-outline px-3 py-1 rounded-lg bg-white/5 border border-white/5">
            {type}
          </span>
        </div>
      </div>
      <button className="p-2 text-outline hover:text-primary transition-colors">
        <MoreVertical className="w-5 h-5" />
      </button>
    </div>
  );
}
