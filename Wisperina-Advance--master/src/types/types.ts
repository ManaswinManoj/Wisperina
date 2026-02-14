export type EmotionType = 'happy' | 'sad' | 'angry' | 'surprised' | 'fearful' | 'neutral';

export interface TranscriptWord {
  word: string;
  start: number;
  end: number;
  speaker?: string;
}

export interface TranscriptSegment {
  id: number;
  text: string;
  start: number;
  end: number;
  speaker?: string;
  emotion?: EmotionType;
  words?: TranscriptWord[];
}

export interface Speaker {
  id: string;
  label: string;
  segments: number[];
}

export interface EmotionStats {
  emotion: EmotionType;
  count: number;
  percentage: number;
}

export interface SpeakerEmotionStats {
  speaker: string;
  emotions: EmotionStats[];
}

export interface AnalysisResult {
  id: string;
  fileName: string;
  fileUrl: string;
  fileType: 'audio' | 'video';
  duration: number;
  transcript: TranscriptSegment[];
  speakers: Speaker[];
  emotionStats: EmotionStats[];
  speakerEmotionStats: SpeakerEmotionStats[];
  createdAt: string;
}

export interface HistoryItem {
  id: string;
  fileName: string;
  fileType: 'audio' | 'video';
  duration: number;
  createdAt: string;
  analysisResult: AnalysisResult;
}
