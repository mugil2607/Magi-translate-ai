export type ViewType = 'home' | 'files' | 'media' | 'history';

export interface TranslationHistory {
  id: string;
  sourceText: string;
  translatedText: string;
  sourceLang: string;
  targetLang: string;
  timestamp: string;
  type: 'text' | 'file' | 'media';
  fileName?: string;
}

export interface FileTask {
  id: string;
  name: string;
  size: string;
  progress: number;
  status: 'uploading' | 'translating' | 'completed';
  type: string;
  sourceLang: string;
  targetLang: string;
}
