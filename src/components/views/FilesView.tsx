import { useState, useRef, useEffect } from 'react';
import { Upload, File, FileImage, FileText, CheckCircle, Download, Search, Folder, ChevronRight, LayoutGrid, Filter, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FileTask } from '../../types';
import { saveTranslation } from '../../lib/db';

export default function FilesView() {
  const [selectedTab, setSelectedTab] = useState<'upload' | 'vault'>('upload');
  const [tasks, setTasks] = useState<FileTask[]>([]);
  const [completed, setCompleted] = useState<{name: string, meta: string, type: string}[]>([
    { name: "Menu_Draft.jpg", meta: "JP → EN", type: "image" },
    { name: "Legal_Terms.docx", meta: "FR → EN", type: "doc" }
  ]);
  const [targetLang, setTargetLang] = useState('Japanese');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles) return;

    const newTasks: FileTask[] = Array.from(selectedFiles).map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: (file.size / 1024).toFixed(1) + ' KB',
      progress: 0,
      status: 'translating',
      type: file.type.includes('image') ? 'image' : 'doc',
      sourceLang: 'Auto',
      targetLang: targetLang
    }));

    setTasks(prev => [...prev, ...newTasks]);
    
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTasks(currentTasks => {
        if (currentTasks.length === 0) return currentTasks;

        const updatedTasks = currentTasks.map(task => {
          if (task.status === 'translating') {
            const nextProgress = task.progress + Math.floor(Math.random() * 20) + 5;
            if (nextProgress >= 100) {
              // Trigger save to firestore
              saveTranslation({
                sourceText: `Translated file: ${task.name}`,
                translatedText: `File translation successful for ${task.name}`,
                sourceLang: task.sourceLang,
                targetLang: task.targetLang,
                type: 'file',
                fileName: task.name
              }).catch(console.error);

              return { ...task, progress: 100, status: 'completed' as const };
            }
            return { ...task, progress: nextProgress };
          }
          return task;
        });

        // Check if any task just completed
        const newlyCompleted = updatedTasks.filter(t => t.status === 'completed');
        if (newlyCompleted.length > 0) {
          setCompleted(prev => [
            ...newlyCompleted.map(t => ({
              name: t.name,
              meta: `Auto → ${t.targetLang.substring(0, 2).toUpperCase()}`,
              type: t.type
            })),
            ...prev
          ]);
          return updatedTasks.filter(t => t.status !== 'completed');
        }

        return updatedTasks;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-12 pb-32"
    >
      <input 
        type="file" 
        multiple 
        hidden 
        ref={fileInputRef} 
        onChange={handleFileSelect}
        accept=".pdf,.docx,.jpg,.jpeg,.png,.txt"
      />

      <section className="text-center mt-12 mb-16">
        <h1 className="text-4xl font-bold mb-4 text-primary">Universal Translation</h1>
        <p className="text-on-surface-variant max-w-2xl mx-auto">
          Break language barriers in any document. Upload your files and let our AI maintain formatting while delivering perfect translations.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Upload Area */}
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="glass-panel rounded-3xl p-12 flex flex-col items-center justify-center min-h-[400px] border-dashed border-2 border-primary/30 relative overflow-hidden group hover:border-secondary/50 transition-all duration-300 cursor-pointer"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl group-hover:bg-secondary/10 transition-colors"></div>
            <div className="relative z-10 text-center flex flex-col items-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-8 border border-primary/20 ethereum-glow">
                <Upload className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-xl font-bold mb-2">Upload any file (PDF, DOCX, JPG)</h2>
              <p className="text-on-surface-variant mb-8 font-semibold opacity-70">Drag and drop or click to browse your local storage</p>
              <button 
                className="bg-primary-container text-on-primary-container px-12 py-4 rounded-full font-bold active:scale-95 transition-transform shadow-lg shadow-primary/20 pointer-events-none"
              >
                Select Files
              </button>
            </div>
          </div>

          {/* Quick Language Actions */}
          <div className="glass-panel rounded-3xl p-6 flex flex-wrap items-center gap-4">
            <span className="text-on-surface-variant font-bold text-xs uppercase tracking-widest">Translate To:</span>
            <div className="flex flex-wrap gap-2">
              {['English', 'Japanese', 'Spanish', 'French', 'German'].map(lang => (
                <button 
                  key={lang}
                  onClick={() => setTargetLang(lang)}
                  className={`px-4 py-1.5 rounded-full border text-xs font-bold transition-all ${lang === targetLang ? 'border-secondary bg-secondary/10 text-secondary' : 'border-white/10 hover:border-secondary'}`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-8">
          {/* Active Tasks */}
          <div className="glass-panel rounded-3xl p-6 ethereal-glow min-h-[250px]">
            <div className="flex items-center gap-2 mb-8">
              <div className={tasks.length > 0 ? "animate-spin text-secondary" : "text-on-surface-variant opacity-30"}>
                <LayoutGrid className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">Active Tasks</h3>
            </div>
            
            <AnimatePresence>
              {tasks.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs text-on-surface-variant font-medium opacity-40 text-center py-12"
                >
                  No active translations
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {tasks.map(task => (
                    <motion.div 
                      key={task.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="p-4 rounded-2xl bg-surface-container-low border border-white/5 space-y-4"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          {task.type === 'image' ? <FileImage className="w-4 h-4 text-primary" /> : <FileText className="w-4 h-4 text-primary" />}
                          <span className="font-bold truncate max-w-[150px] text-xs">{task.name}</span>
                        </div>
                        <span className="text-secondary font-bold text-xs">{task.progress}%</span>
                      </div>
                      <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-secondary processing-aura"
                          initial={{ width: 0 }}
                          animate={{ width: `${task.progress}%` }}
                        />
                      </div>
                      <p className="text-on-surface-variant text-[10px] uppercase font-black tracking-widest flex items-center gap-2">
                        <Loader2 className="w-3 h-3 animate-spin" />
                        Translating to {task.targetLang}...
                      </p>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Completed Files */}
          <div className="glass-panel rounded-3xl p-6 flex-grow h-full">
            <div className="flex items-center gap-2 mb-8">
              <CheckCircle className="w-6 h-6 text-primary" />
              <h3 className="text-lg font-bold">Completed</h3>
            </div>
            <div className="space-y-4">
              <AnimatePresence>
                {completed.map((file, i) => (
                  <FileEntry key={file.name + i} name={file.name} meta={file.meta} type={file.type as any} />
                ))}
              </AnimatePresence>
            </div>
            <button className="w-full mt-12 text-primary font-bold text-xs hover:underline flex items-center justify-center gap-2">
              View History <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FileEntry({ name, meta, type }: { name: string, meta: string, type: 'image' | 'doc' }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between p-4 rounded-xl bg-surface-container border border-white/5 group hover:bg-surface-bright transition-colors cursor-pointer"
    >
      <div className="flex items-center gap-3">
        {type === 'image' ? <FileImage className="w-5 h-5 text-on-surface-variant" /> : <File className="w-5 h-5 text-on-surface-variant" />}
        <div className="flex flex-col">
          <span className="font-bold text-xs truncate max-w-[120px]">{name}</span>
          <span className="text-[10px] text-on-surface-variant font-medium">{meta}</span>
        </div>
      </div>
      <button className="w-8 h-8 rounded-full flex items-center justify-center border border-primary/30 text-primary hover:bg-primary hover:text-on-primary transition-all active:scale-90">
        <Download className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
