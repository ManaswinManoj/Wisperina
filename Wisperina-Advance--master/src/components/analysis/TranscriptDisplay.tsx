import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { useAnalysis } from '@/contexts/AnalysisContext';
import { getEmotionLabel } from '@/lib/emotionUtils';
import { cn } from '@/lib/utils';

export function TranscriptDisplay() {
  const { currentAnalysis, currentTime, setCurrentTime } = useAnalysis();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const activeSegmentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeSegmentRef.current && scrollAreaRef.current) {
      activeSegmentRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [currentTime]);

  if (!currentAnalysis) {
    return null;
  }

  const handleSegmentClick = (startTime: number) => {
    setCurrentTime(startTime);
  };

  const getSpeakerLabel = (speakerId: string | undefined) => {
    if (!speakerId) return 'Unknown';
    const speaker = currentAnalysis.speakers.find((s) => s.id === speakerId);
    return speaker?.label || speakerId;
  };

  return (
    <Card className="border-2 glow-border h-full">
      <CardHeader>
        <CardTitle className="glow-text">Transcript</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px] pr-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {currentAnalysis.transcript.map((segment) => {
              const isActive = currentTime >= segment.start && currentTime <= segment.end;
              const speakerLabel = getSpeakerLabel(segment.speaker);

              return (
                <div
                  key={segment.id}
                  ref={isActive ? activeSegmentRef : null}
                  onClick={() => handleSegmentClick(segment.start)}
                  className={cn(
                    'p-4 rounded-sm border cursor-pointer transition-all duration-200',
                    isActive
                      ? 'border-primary bg-primary/10 glow-border'
                      : 'border-border hover:border-primary/50'
                  )}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="font-mono">
                        {speakerLabel}
                      </Badge>
                      <span className="text-xs text-muted-foreground font-mono">
                        {Math.floor(segment.start / 60)}:{(Math.floor(segment.start) % 60).toString().padStart(2, '0')}
                      </span>
                    </div>
                    {segment.emotion && (
                      <Badge
                        variant="outline"
                        className={cn(
                          'font-mono',
                          `emotion-${segment.emotion}`
                        )}
                      >
                        {getEmotionLabel(segment.emotion)}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed">{segment.text}</p>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
