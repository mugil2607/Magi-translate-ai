import { useState, useRef, useEffect } from 'react';
import { Copy, Share2, Languages, ArrowRightLeft, Mic, BrainCircuit, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { translateText, detectLanguage } from '../../lib/gemini';
import { TranslationHistory } from '../../types';
import { saveTranslation } from '../../lib/db';

export default function HomeView() {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [sourceLang, setSourceLang] = useState('Detecting...');
  const [targetLang, setTargetLang] = useState('Japanese');

  const translate = async () => {
    if (!inputText) return;
    setIsTranslating(true);
    const result = await translateText(inputText, sourceLang === 'Detecting...' ? 'Auto' : sourceLang, targetLang);
    setTranslatedText(result);
    setIsTranslating(false);

    // Save to Firestore
    try {
      await saveTranslation({
        sourceText: inputText,
        translatedText: result,
        sourceLang: sourceLang === 'Detecting...' ? 'Auto' : sourceLang,
        targetLang,
        type: 'text'
      });
    } catch (e) {
      console.error("Failed to save translation history", e);
    }
  };

  const detect = async () => {
    if (inputText.length < 5) return;
    setIsDetecting(true);
    const detected = await detectLanguage(inputText);
    setSourceLang(detected);
    setIsDetecting(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputText && inputText.length > 5) {
        detect();
        translate();
      } else {
        setSourceLang('Detecting...');
        setTranslatedText('');
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [inputText, targetLang]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12 pb-24"
    >
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-8">
        {/* Main Translation Card */}
        <div className="lg:col-span-8 glass-panel rounded-3xl p-8 ethereal-glow">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <button className={`px-4 py-2 rounded-full text-xs font-bold border transition-all flex items-center gap-2 ${isDetecting ? 'bg-primary/5 border-primary/10 animate-pulse' : 'bg-primary/10 text-primary border-primary/20'}`}>
                {isDetecting ? 'Detecting...' : sourceLang}
              </button>
              <ArrowRightLeft className="w-5 h-5 text-on-surface-variant" />
              <button className="bg-secondary/10 text-secondary px-4 py-2 rounded-full text-xs font-bold border border-secondary/20 flex items-center gap-2 hover:bg-secondary/20 transition-all">
                {targetLang}
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
                <Copy className="w-5 h-5" />
              </button>
              <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative group">
            <textarea 
              className="w-full bg-transparent border-0 border-b border-white/10 p-0 text-2xl md:text-3xl font-bold text-on-surface placeholder:text-on-surface-variant/30 focus:ring-0 focus:border-secondary resize-none min-h-[200px] transition-all"
              placeholder="Type or paste text to translate..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            
            <AnimatePresence>
              {isTranslating && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute bottom-4 right-4 flex items-center gap-2"
                >
                  <div className="w-3 h-3 bg-secondary rounded-full animate-pulse shadow-[0_0_10px_#5de6ff]"></div>
                  <span className="text-xs font-bold text-secondary">AI Processing...</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {translatedText && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-8 pt-8 border-t border-white/10"
            >
              <p className="text-2xl font-bold text-secondary mb-4">
                {translatedText}
              </p>
            </motion.div>
          )}

          <div className="mt-8 flex justify-center">
            <button className="w-16 h-16 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all ethereal-glow group">
              <Mic className="w-8 h-8 group-hover:scale-110" />
            </button>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="glass-panel rounded-3xl p-6">
            <h3 className="font-bold text-lg text-primary mb-4">Popular Languages</h3>
            <div className="flex flex-wrap gap-2">
              {['Spanish', 'French', 'German', 'Chinese', 'Korean', 'Italian'].map(lang => (
                <span 
                  key={lang}
                  onClick={() => setTargetLang(lang)}
                  className="px-4 py-1.5 bg-surface-container rounded-full border border-white/5 text-xs font-bold hover:border-secondary transition-colors cursor-pointer"
                >
                  {lang}
                </span>
              ))}
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-tertiary-container/30 flex items-center justify-center">
                  <BrainCircuit className="w-6 h-6 text-tertiary" />
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface-variant">Model Active</p>
                  <p className="font-bold text-on-surface">Gemini 2.0 Flash</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 relative overflow-hidden h-48 group">
             <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbU6fWCd3B-aMZvKyA3ekFjJ83zMAVHr6HDRWdDPZTN-au0p_yojHgEMPxVmUjXsbed4klFKwJIJ8oSZYPI-BaU5njw0EDN6638EuQZ1VO31MJsQ2NkFR5s5wSxhlK-StwUeW4Jbiy6PTBT4bL1dke-5dZah0RpQgTrgv7xScTBSvBzxZC4hi0PIUqlTUbBHMtlmG-7Dpu8aZ2PBNNMI5JR7S58aPv0JtfuJ-8ca--Wog_HehSpWawNzl5DH803WRf9swAPIlqck4" 
              className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700"
              alt="Premium"
            />
            <div className="relative z-10 flex flex-col h-full justify-end">
              <h4 className="text-xl font-bold text-on-surface">Premium Magic</h4>
              <p className="text-xs font-semibold text-secondary">Unlimited high-fidelity voice translations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent History Section snippet */}
      <section>
        <div className="flex items-center justify-between mb-6 px-2">
          <h2 className="text-2xl font-bold text-on-surface">Recent Translations</h2>
          <button className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
            View All History
            <ArrowRightLeft className="w-4 h-4 rotate-90" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <RecentEntry original="The future of intelligence is here." translated="知性の未来がここにあります。" from="EN" to="JP" time="2m ago" />
          <RecentEntry original="How do I get to the city center?" translated="Comment se rendre au centre-ville ?" from="EN" to="FR" time="15m ago" />
          <RecentEntry original="Where is the nearest cafe?" translated="Wo ist das nächste Café?" from="EN" to="DE" time="1h ago" />
        </div>
      </section>
    </motion.div>
  );
}

function RecentEntry({ original, translated, from, to, time }: { original: string, translated: string, from: string, to: string, time: string }) {
  return (
    <div className="glass-panel rounded-2xl p-6 hover:border-primary/40 transition-all cursor-pointer group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-2 items-center">
          <span className="text-xs font-bold text-primary">{from}</span>
          <ArrowRightLeft className="w-3 h-3 text-on-surface-variant" />
          <span className="text-xs font-bold text-secondary">{to}</span>
        </div>
        <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">{time}</span>
      </div>
      <p className="text-sm text-on-surface mb-2 line-clamp-1">{original}</p>
      <p className="text-sm text-secondary font-bold line-clamp-1">{translated}</p>
    </div>
  );
}
