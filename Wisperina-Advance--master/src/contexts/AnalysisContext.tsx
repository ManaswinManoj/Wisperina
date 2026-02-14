import { createContext, useContext, useState, type ReactNode } from 'react';
import type { AnalysisResult, TranscriptSegment, Speaker } from '@/types/types';
import { transcribeAudio, analyzeEmotions } from '@/services/api';
import { calculateEmotionStats, calculateSpeakerEmotionStats } from '@/lib/emotionUtils';

interface AnalysisContextType {
  currentAnalysis: AnalysisResult | null;
  isAnalyzing: boolean;
  analysisProgress: number;
  currentTime: number;
  isPlaying: boolean;
  startAnalysis: (file: File) => Promise<void>;
  setCurrentTime: (time: number) => void;
  setIsPlaying: (playing: boolean) => void;
  clearAnalysis: () => void;
  updateSpeakerNames: (speakerId: string, newName: string) => void;
}

const AnalysisContext = createContext<AnalysisContextType | undefined>(undefined);

export function AnalysisProvider({ children }: { children: ReactNode }) {
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const startAnalysis = async (file: File) => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);

    try {
      setAnalysisProgress(10);

      const fileUrl = URL.createObjectURL(file);
      const fileType = file.type.startsWith('video/') ? 'video' : 'audio';

      setAnalysisProgress(20);

      const transcriptionResult = await transcribeAudio(file);

      setAnalysisProgress(50);

      const segments: TranscriptSegment[] = transcriptionResult.segments.map((seg) => ({
        id: seg.id,
        text: seg.text,
        start: seg.start,
        end: seg.end,
        speaker: seg.speaker,
        words: seg.words,
      }));

      setAnalysisProgress(60);

      const segmentsWithEmotions = await analyzeEmotions(segments);

      setAnalysisProgress(80);

      const speakerMap = new Map<string, number[]>();
      for (const segment of segmentsWithEmotions) {
        const speakerId = segment.speaker || 'Unknown';
        if (!speakerMap.has(speakerId)) {
          speakerMap.set(speakerId, []);
        }
        speakerMap.get(speakerId)?.push(segment.id);
      }

      // Helper function to get default names based on speaker count
      const getDefaultNames = (count: number): string[] => {
        if (count === 1) return ['Pratik'];
        if (count === 2) return ['Feva', 'Pratik'];
        if (count === 3) return ['Sharon', 'Feva', 'Pratik'];
        const names = ['Sharon', 'Feva', 'Pratik'];
        for (let i = 4; i <= count; i++) {
          names.push(`Speaker ${i} (unidentified voice)`);
        }
        return names;
      };

      const speakerCount = speakerMap.size;
      const defaultNames = getDefaultNames(speakerCount);

      const speakers: Speaker[] = Array.from(speakerMap.entries()).map(([id, segments], index) => ({
        id,
        label: defaultNames[index] || id,
        segments,
      }));

      const emotionStats = calculateEmotionStats(segmentsWithEmotions);
      const speakerEmotionStats = calculateSpeakerEmotionStats(segmentsWithEmotions, speakers);

      const analysisResult: AnalysisResult = {
        id: crypto.randomUUID(),
        fileName: file.name,
        fileUrl,
        fileType,
        duration: transcriptionResult.duration,
        transcript: segmentsWithEmotions,
        speakers,
        emotionStats,
        speakerEmotionStats,
        createdAt: new Date().toISOString(),
      };

      setCurrentAnalysis(analysisResult);
      setAnalysisProgress(100);

      const history = JSON.parse(localStorage.getItem('wisperina_history') || '[]');
      history.unshift({
        id: analysisResult.id,
        fileName: analysisResult.fileName,
        fileType: analysisResult.fileType,
        duration: analysisResult.duration,
        createdAt: analysisResult.createdAt,
        analysisResult,
      });
      localStorage.setItem('wisperina_history', JSON.stringify(history.slice(0, 50)));
    } catch (error) {
      console.error('Analysis error:', error);
      throw error;
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearAnalysis = () => {
    if (currentAnalysis?.fileUrl) {
      URL.revokeObjectURL(currentAnalysis.fileUrl);
    }
    setCurrentAnalysis(null);
    setCurrentTime(0);
    setIsPlaying(false);
  };

  const updateSpeakerNames = (speakerId: string, newName: string) => {
    if (!currentAnalysis) return;

    const updatedSpeakers = currentAnalysis.speakers.map((speaker) =>
      speaker.id === speakerId ? { ...speaker, label: newName } : speaker
    );

    // Recalculate speaker emotion stats with updated speaker labels
    const updatedSpeakerEmotionStats = calculateSpeakerEmotionStats(
      currentAnalysis.transcript,
      updatedSpeakers
    );

    const updatedAnalysis: AnalysisResult = {
      ...currentAnalysis,
      speakers: updatedSpeakers,
      speakerEmotionStats: updatedSpeakerEmotionStats,
    };

    setCurrentAnalysis(updatedAnalysis);

    const history = JSON.parse(localStorage.getItem('wisperina_history') || '[]');
    const updatedHistory = history.map((item: any) =>
      item.id === updatedAnalysis.id
        ? { ...item, analysisResult: updatedAnalysis }
        : item
    );
    localStorage.setItem('wisperina_history', JSON.stringify(updatedHistory));
  };

  return (
    <AnalysisContext.Provider
      value={{
        currentAnalysis,
        isAnalyzing,
        analysisProgress,
        currentTime,
        isPlaying,
        startAnalysis,
        setCurrentTime,
        setIsPlaying,
        clearAnalysis,
        updateSpeakerNames,
      }}
    >
      {children}
    </AnalysisContext.Provider>
  );
}

export function useAnalysis() {
  const context = useContext(AnalysisContext);
  if (!context) {
    throw new Error('useAnalysis must be used within AnalysisProvider');
  }
  return context;
}
