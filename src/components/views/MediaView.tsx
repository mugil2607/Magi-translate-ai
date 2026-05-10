import { useState } from 'react';
import { Play, Mic, Settings2, BrainCircuit, Languages, ArrowUpDown, Subtitles, Volume2, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function MediaView() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-12 pb-32"
    >
      <div className="text-center space-y-4 pt-12">
        <h1 className="text-5xl font-black text-white tracking-tight">Media Translator</h1>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto opacity-80">
          Seamlessly translate audio and video assets with neural-sync dubbing and real-time subtitle generation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Main Video Box */}
          <div className="glass-panel rounded-3xl overflow-hidden amethyst-glow relative group">
            <div className="aspect-video w-full bg-surface-container-lowest relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgJ1An35rhOEb9kjaBOfIq46-Wpnl1hlWWT9WJUM_k5ExZBM_5GHx452CfoJRFbttMOIMArq2DFBf791FWrKtumOLvjfvjE8ok0NFF2Bm3noHjyoiwgcfkS8ooHn77JjJHfHOIgMoIMC3Xz9ukCa-XT8PWpHFFu-THkHSk86H9ZkLdpWIdsmGNuewuZqHr7-qThiqHthUH1TtsOS0NTc-WCCl1jgGQdZDjOIj2Nq-Q6VbQii3S7yMkh9qyPfgoCcw-FW-lT8sXscE"
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-all duration-[2000ms]"
                alt="Video"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 rounded-full bg-primary/20 backdrop-blur-md border border-primary/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
                  <Play className="fill-primary text-primary w-10 h-10" />
                </button>
              </div>
              
              <div className="absolute bottom-12 left-0 w-full px-12 text-center pointer-events-none">
                <div className="bg-black/60 backdrop-blur-sm inline-block px-6 py-2 rounded-xl font-bold text-secondary border border-secondary/20 shadow-2xl">
                  AI: [Translating...] "Connecting humanity through universal understanding."
                </div>
              </div>
            </div>
            <div className="h-1.5 w-full bg-white/10">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '66%' }}
                className="h-full bg-secondary cyan-glow"
              />
            </div>
          </div>

          {/* Visualization */}
          <div className="glass-panel rounded-3xl p-8 flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Mic className="w-6 h-6 text-secondary" />
                <span className="text-xl font-bold text-on-surface">Audio Feed</span>
              </div>
              <span className="text-xs font-bold text-on-surface-variant opacity-60">02:45 / 04:12</span>
            </div>
            <div className="h-24 flex items-end gap-1.5 px-2">
              {[30, 50, 80, 45, 60, 90, 35, 55, 75, 20, 40, 85, 65, 45, 95, 70, 50, 30, 80, 60, 40, 75, 55, 90, 25, 45, 80, 35, 65, 85].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.02 }}
                  className="flex-1 bg-gradient-to-t from-primary to-secondary rounded-full"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="glass-panel rounded-3xl p-8 space-y-8 border-primary/20">
            <h2 className="text-xl font-bold text-primary">Translation Parameters</h2>
            
            <div className="space-y-4">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest opacity-70">Source Language</label>
              <div className="flex items-center justify-between p-4 bg-surface-container rounded-xl border border-white/5 hover:border-primary/40 transition-all cursor-pointer group">
                <span className="font-bold">English (US)</span>
                <ChevronRight className="w-5 h-5 text-on-surface-variant group-hover:rotate-90 transition-transform" />
              </div>
            </div>

            <div className="flex justify-center">
              <div className="bg-primary/10 p-3 rounded-full border border-primary/20">
                <ArrowUpDown className="w-6 h-6 text-primary" />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest opacity-70">Target Language</label>
              <div className="flex items-center justify-between p-4 bg-surface-container rounded-xl border border-white/5 hover:border-secondary/40 transition-all cursor-pointer group">
                <span className="font-bold">Japanese (Tokyo)</span>
                <ChevronRight className="w-5 h-5 text-on-surface-variant group-hover:rotate-90 transition-transform" />
              </div>
            </div>

            <div className="space-y-6 pt-4">
              <ToggleRow icon={<Volume2 />} label="Real-time Dubbing" sub="Neural voice synthesis" active={true} />
              <ToggleRow icon={<Subtitles />} label="Live Subtitles" sub="Dynamic text overlay" active={false} />
            </div>

            <button className="w-full bg-primary py-4 rounded-2xl text-on-primary font-black text-lg amethyst-glow active:scale-95 transition-all hover:bg-primary/90">
              Process Media
            </button>
          </div>

          <div className="glass-panel rounded-3xl p-8 space-y-6">
            <div className="flex items-center gap-3">
              <BrainCircuit className="w-6 h-6 text-primary" />
              <h3 className="text-lg font-bold text-on-surface">Active Engine</h3>
            </div>
            <StatRow label="Accuracy" value="99.2%" progress={99} color="bg-secondary" />
            <StatRow label="Latency" value="42ms" progress={15} color="bg-primary" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ToggleRow({ icon, label, sub, active }: { icon: any, label: string, sub: string, active: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className={`p-2 rounded-lg ${active ? 'text-primary' : 'text-on-surface-variant'}`}>
          {icon}
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-sm tracking-tight">{label}</span>
          <span className="text-[10px] font-medium text-on-surface-variant opacity-60">{sub}</span>
        </div>
      </div>
      <div className={`w-12 h-6 rounded-full relative flex items-center px-1 transition-colors ${active ? 'bg-primary' : 'bg-surface-container-highest'}`}>
        <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-all ${active ? 'ml-auto' : ''}`} />
      </div>
    </div>
  );
}

function StatRow({ label, value, progress, color }: { label: string, value: string, progress: number, color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-xs font-bold">
        <span className="text-on-surface-variant opacity-60">{label}</span>
        <span className={color.replace('bg-', 'text-')}>{value}</span>
      </div>
      <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className={`h-full ${color}`} 
        />
      </div>
    </div>
  );
}
