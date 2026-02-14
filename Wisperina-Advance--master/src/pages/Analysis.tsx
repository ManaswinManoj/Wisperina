import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MediaPlayer } from '@/components/analysis/MediaPlayer';
import { Timeline } from '@/components/analysis/Timeline';
import { TranscriptDisplay } from '@/components/analysis/TranscriptDisplay';
import { EmotionCharts } from '@/components/analysis/EmotionCharts';
import { TextToSpeech } from '@/components/analysis/TextToSpeech';
import { SpeakerEditor } from '@/components/analysis/SpeakerEditor';
import { ExportTranscript } from '@/components/analysis/ExportTranscript';
import { useAnalysis } from '@/contexts/AnalysisContext';

export default function Analysis() {
  const navigate = useNavigate();
  const { currentAnalysis, clearAnalysis } = useAnalysis();

  useEffect(() => {
    if (!currentAnalysis) {
      navigate('/');
    }
  }, [currentAnalysis, navigate]);

  const handleBack = () => {
    clearAnalysis();
    navigate('/');
  };

  if (!currentAnalysis) {
    return null;
  }

  return (
    <div className="min-h-screen matrix-grid p-6">
      <div className="max-w-[1800px] mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={handleBack}
              className="glow-border"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold glow-text">WISPERINA</h1>
              <p className="text-sm text-muted-foreground">{currentAnalysis.fileName}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            <MediaPlayer />
            <Timeline />
            <TextToSpeech />
          </div>

          <div className="space-y-6">
            <SpeakerEditor />
            <ExportTranscript />
            <EmotionCharts />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <TranscriptDisplay />
        </div>
      </div>
    </div>
  );
}
