import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAnalysis } from '@/contexts/AnalysisContext';
import { useToast } from '@/hooks/use-toast';

export function ExportTranscript() {
  const { currentAnalysis } = useAnalysis();
  const { toast } = useToast();

  if (!currentAnalysis) {
    return null;
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSpeakerLabel = (speakerId: string | undefined) => {
    if (!speakerId) return 'Unknown Speaker';
    const speaker = currentAnalysis.speakers.find((s) => s.id === speakerId);
    return speaker?.label || speakerId;
  };

  const exportAsText = () => {
    let content = `WISPERINA TRANSCRIPT\n`;
    content += `File: ${currentAnalysis.fileName}\n`;
    content += `Duration: ${formatTime(currentAnalysis.duration)}\n`;
    content += `Date: ${new Date(currentAnalysis.createdAt).toLocaleString()}\n`;
    content += `\n${'='.repeat(60)}\n\n`;

    for (const segment of currentAnalysis.transcript) {
      const speaker = getSpeakerLabel(segment.speaker);
      const time = formatTime(segment.start);
      const emotion = segment.emotion ? ` [${segment.emotion}]` : '';
      content += `${speaker}${emotion} [${time}]:\n${segment.text}\n\n`;
    }

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentAnalysis.fileName}_transcript.txt`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: 'Transcript exported',
      description: 'Text file downloaded successfully',
    });
  };

  const exportAsJSON = () => {
    const exportData = {
      fileName: currentAnalysis.fileName,
      duration: currentAnalysis.duration,
      createdAt: currentAnalysis.createdAt,
      speakers: currentAnalysis.speakers,
      transcript: currentAnalysis.transcript.map((seg) => ({
        speaker: getSpeakerLabel(seg.speaker),
        text: seg.text,
        start: seg.start,
        end: seg.end,
        emotion: seg.emotion,
      })),
      emotionStats: currentAnalysis.emotionStats,
      speakerEmotionStats: currentAnalysis.speakerEmotionStats,
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentAnalysis.fileName}_analysis.json`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: 'Analysis exported',
      description: 'JSON file downloaded successfully',
    });
  };

  return (
    <Card className="border-2 glow-border">
      <CardHeader>
        <CardTitle className="glow-text">Export Transcript</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          Download the corrected transcript with speaker names
        </p>
        <div className="flex gap-2">
          <Button
            onClick={exportAsText}
            variant="outline"
            className="flex-1 glow-border"
          >
            <Download className="w-4 h-4 mr-2" />
            Export as Text
          </Button>
          <Button
            onClick={exportAsJSON}
            variant="outline"
            className="flex-1 glow-border"
          >
            <Download className="w-4 h-4 mr-2" />
            Export as JSON
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
