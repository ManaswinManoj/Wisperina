import { useState } from 'react';
import { Volume2, Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAnalysis } from '@/contexts/AnalysisContext';
import { textToSpeech } from '@/services/api';
import { useToast } from '@/hooks/use-toast';

export function TextToSpeech() {
  const { currentAnalysis } = useAnalysis();
  const [isGenerating, setIsGenerating] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const { toast } = useToast();

  if (!currentAnalysis) {
    return null;
  }

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const fullText = currentAnalysis.transcript.map((seg) => seg.text).join(' ');
      const audioBlob = await textToSpeech(fullText);
      const url = URL.createObjectURL(audioBlob);
      setAudioUrl(url);
      toast({
        title: 'Success',
        description: 'Audio generated successfully!',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to generate audio',
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (audioUrl) {
      const a = document.createElement('a');
      a.href = audioUrl;
      a.download = `${currentAnalysis.fileName}_tts.mp3`;
      a.click();
    }
  };

  return (
    <Card className="border-2 glow-border">
      <CardHeader>
        <CardTitle className="glow-text">Text-to-Speech</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Convert the transcript back to speech audio
        </p>

        <div className="flex gap-2">
          <Button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="glow-border"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 mr-2" />
                Generate Audio
              </>
            )}
          </Button>

          {audioUrl && (
            <Button
              onClick={handleDownload}
              variant="outline"
              className="glow-border"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          )}
        </div>

        {audioUrl && (
          <div className="p-4 bg-muted rounded-sm border border-border">
            <audio controls src={audioUrl} className="w-full" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
