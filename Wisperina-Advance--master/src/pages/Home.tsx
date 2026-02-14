import { useState } from 'react';
import { useNavigate } from 'react-router';
import { FileUpload } from '@/components/analysis/FileUpload';
import { Progress } from '@/components/ui/progress';
import { useAnalysis } from '@/contexts/AnalysisContext';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const navigate = useNavigate();
  const { startAnalysis, isAnalyzing, analysisProgress } = useAnalysis();
  const { toast } = useToast();
  const [analysisStage, setAnalysisStage] = useState('');

  const handleFileSelect = async (file: File) => {
    try {
      setAnalysisStage('Transcribing audio...');
      await startAnalysis(file);
      setAnalysisStage('');
      navigate('/analysis');
    } catch (error) {
      toast({
        title: 'Analysis Failed',
        description: error instanceof Error ? error.message : 'Failed to analyze file',
        variant: 'destructive',
      });
      setAnalysisStage('');
    }
  };

  return (
    <div className="min-h-screen matrix-grid flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-4xl space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold glow-text tracking-wider">
            WISPERINA
          </h1>
          <p className="text-xl text-muted-foreground">
            Audio/Video Analysis System
          </p>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            Upload your audio or video files to transcribe speech, identify speakers,
            detect emotions, and visualize insights through interactive timelines and charts.
          </p>
        </div>

        {isAnalyzing ? (
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-lg glow-text mb-4">{analysisStage}</p>
              <Progress value={analysisProgress} className="h-2" />
              <p className="text-sm text-muted-foreground mt-2">
                {analysisProgress}% Complete
              </p>
            </div>
          </div>
        ) : (
          <FileUpload onFileSelect={handleFileSelect} />
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="p-4 border border-border rounded-sm glow-border">
            <div className="text-2xl mb-2">🎤</div>
            <h3 className="font-bold mb-1">Speech-to-Text</h3>
            <p className="text-xs text-muted-foreground">
              Accurate transcription with speaker identification
            </p>
          </div>
          <div className="p-4 border border-border rounded-sm glow-border">
            <div className="text-2xl mb-2">😊</div>
            <h3 className="font-bold mb-1">Emotion Analysis</h3>
            <p className="text-xs text-muted-foreground">
              AI-powered emotion detection for each segment
            </p>
          </div>
          <div className="p-4 border border-border rounded-sm glow-border">
            <div className="text-2xl mb-2">📊</div>
            <h3 className="font-bold mb-1">Visual Insights</h3>
            <p className="text-xs text-muted-foreground">
              Interactive timelines and emotion statistics
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
