import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAnalysis } from '@/contexts/AnalysisContext';
import { getEmotionColor } from '@/lib/emotionUtils';

export function Timeline() {
  const { currentAnalysis, currentTime, setCurrentTime } = useAnalysis();

  if (!currentAnalysis) {
    return null;
  }

  const handleSegmentClick = (startTime: number) => {
    setCurrentTime(startTime);
  };

  const getSpeakerLabel = (speakerId: string | undefined) => {
    if (!speakerId) return 'Unknown Speaker';
    const speaker = currentAnalysis.speakers.find((s) => s.id === speakerId);
    return speaker?.label || speakerId;
  };

  return (
    <Card className="border-2 glow-border">
      <CardHeader>
        <CardTitle className="glow-text">Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative h-24 bg-muted rounded-sm border border-border overflow-hidden">
          <div className="absolute inset-0 flex">
            {currentAnalysis.transcript.map((segment) => {
              const startPercent = (segment.start / currentAnalysis.duration) * 100;
              const widthPercent = ((segment.end - segment.start) / currentAnalysis.duration) * 100;
              const isActive = currentTime >= segment.start && currentTime <= segment.end;
              const speakerLabel = getSpeakerLabel(segment.speaker);

              return (
                <div
                  key={segment.id}
                  onClick={() => handleSegmentClick(segment.start)}
                  className={`
                    absolute h-full cursor-pointer transition-all duration-200
                    hover:opacity-80 border-r border-background
                    ${isActive ? 'ring-2 ring-primary' : ''}
                  `}
                  style={{
                    left: `${startPercent}%`,
                    width: `${widthPercent}%`,
                    backgroundColor: segment.emotion
                      ? getEmotionColor(segment.emotion)
                      : 'hsl(var(--muted))',
                    opacity: isActive ? 1 : 0.6,
                  }}
                  title={`${speakerLabel}: ${segment.text.substring(0, 50)}...`}
                />
              );
            })}
          </div>

          <div
            className="absolute top-0 bottom-0 w-0.5 bg-foreground z-10 pointer-events-none"
            style={{
              left: `${(currentTime / currentAnalysis.duration) * 100}%`,
            }}
          >
            <div className="absolute -top-1 -left-1.5 w-3 h-3 bg-foreground rounded-full" />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-3 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: 'hsl(var(--emotion-happy))' }} />
            <span>Happy</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: 'hsl(var(--emotion-sad))' }} />
            <span>Sad</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: 'hsl(var(--emotion-angry))' }} />
            <span>Angry</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: 'hsl(var(--emotion-surprised))' }} />
            <span>Surprised</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: 'hsl(var(--emotion-fearful))' }} />
            <span>Fearful</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: 'hsl(var(--emotion-neutral))' }} />
            <span>Neutral</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
