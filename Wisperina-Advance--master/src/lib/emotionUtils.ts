import type { EmotionType, EmotionStats, SpeakerEmotionStats, TranscriptSegment } from '@/types/types';

export function calculateEmotionStats(segments: TranscriptSegment[]): EmotionStats[] {
  const emotionCounts: Record<EmotionType, number> = {
    happy: 0,
    sad: 0,
    angry: 0,
    surprised: 0,
    fearful: 0,
    neutral: 0,
  };

  for (const segment of segments) {
    if (segment.emotion) {
      emotionCounts[segment.emotion]++;
    }
  }

  const total = segments.length;
  const stats: EmotionStats[] = [];

  for (const [emotion, count] of Object.entries(emotionCounts)) {
    stats.push({
      emotion: emotion as EmotionType,
      count,
      percentage: total > 0 ? (count / total) * 100 : 0,
    });
  }

  return stats.sort((a, b) => b.count - a.count);
}

export function calculateSpeakerEmotionStats(
  segments: TranscriptSegment[],
  speakers?: Array<{ id: string; label: string }>
): SpeakerEmotionStats[] {
  const speakerEmotions: Record<string, Record<EmotionType, number>> = {};

  for (const segment of segments) {
    const speakerId = segment.speaker || 'Unknown';
    if (!speakerEmotions[speakerId]) {
      speakerEmotions[speakerId] = {
        happy: 0,
        sad: 0,
        angry: 0,
        surprised: 0,
        fearful: 0,
        neutral: 0,
      };
    }
    if (segment.emotion) {
      speakerEmotions[speakerId][segment.emotion]++;
    }
  }

  const stats: SpeakerEmotionStats[] = [];

  for (const [speakerId, emotions] of Object.entries(speakerEmotions)) {
    const total = Object.values(emotions).reduce((sum, count) => sum + count, 0);
    const emotionStats: EmotionStats[] = [];

    for (const [emotion, count] of Object.entries(emotions)) {
      emotionStats.push({
        emotion: emotion as EmotionType,
        count,
        percentage: total > 0 ? (count / total) * 100 : 0,
      });
    }

    // Get the speaker label from the speakers array
    const speakerLabel = speakers?.find((s) => s.id === speakerId)?.label || speakerId;

    stats.push({
      speaker: speakerLabel,
      emotions: emotionStats.sort((a, b) => b.count - a.count),
    });
  }

  return stats;
}

export function getEmotionColor(emotion: EmotionType): string {
  const colors: Record<EmotionType, string> = {
    happy: 'hsl(var(--emotion-happy))',
    sad: 'hsl(var(--emotion-sad))',
    angry: 'hsl(var(--emotion-angry))',
    surprised: 'hsl(var(--emotion-surprised))',
    fearful: 'hsl(var(--emotion-fearful))',
    neutral: 'hsl(var(--emotion-neutral))',
  };
  return colors[emotion];
}

export function getEmotionLabel(emotion: EmotionType): string {
  const labels: Record<EmotionType, string> = {
    happy: '😊 Happy',
    sad: '😢 Sad',
    angry: '😠 Angry',
    surprised: '😲 Surprised',
    fearful: '😨 Fearful',
    neutral: '😐 Neutral',
  };
  return labels[emotion];
}
