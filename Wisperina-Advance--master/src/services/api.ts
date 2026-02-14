import axios from 'axios';
import type { EmotionType, TranscriptSegment } from '@/types/types';

const APP_ID = import.meta.env.VITE_APP_ID || 'app-8c5hwb3syt4x';

const STT_API_URL = 'https://api-integrations.appmedo.com/app-8c5hwb3syt4x/api-Xa6JZJO25zqa/v1/audio/transcriptions';
const TTS_API_URL = 'https://api-integrations.appmedo.com/app-8c5hwb3syt4x/api-wL1znZBlexBY/v1/audio/speech';
const LLM_API_URL = 'https://api-integrations.appmedo.com/app-8c5hwb3syt4x/api-rLob8RdzAOl9/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse';

const STT_API_KEY = 'aoampOdNvwF3csAVKJNXX0h0KlQ2bDJU';

interface STTResponse {
  task: string;
  language: string;
  duration: number;
  text: string;
  segments: Array<{
    id: number;
    text: string;
    start: number;
    end: number;
    speaker?: string;
    words?: Array<{
      word: string;
      start: number;
      end: number;
      speaker?: string;
    }>;
  }>;
}

export async function transcribeAudio(file: File): Promise<STTResponse> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('response_format', 'verbose_json');
  formData.append('speaker_labels', 'true');
  formData.append('timestamp_granularities', 'word');

  try {
    const response = await axios.post(STT_API_URL, formData, {
      headers: {
        'Authorization': `Bearer ${STT_API_KEY}`,
      },
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.data?.status === 999) {
      throw new Error(error.response.data.msg);
    }
    throw new Error('Failed to transcribe audio. Please try again.');
  }
}

export async function analyzeEmotions(segments: TranscriptSegment[]): Promise<TranscriptSegment[]> {
  const segmentsWithEmotions: TranscriptSegment[] = [];

  for (const segment of segments) {
    try {
      const emotion = await analyzeSegmentEmotion(segment.text);
      segmentsWithEmotions.push({
        ...segment,
        emotion,
      });
    } catch (error) {
      segmentsWithEmotions.push({
        ...segment,
        emotion: 'neutral',
      });
    }
  }

  return segmentsWithEmotions;
}

async function analyzeSegmentEmotion(text: string): Promise<EmotionType> {
  try {
    const response = await fetch(LLM_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-App-Id': APP_ID,
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `Analyze the emotion in this text and respond with ONLY ONE WORD from this list: happy, sad, angry, surprised, fearful, neutral. Text: "${text}"`,
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      return 'neutral';
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    let fullText = '';

    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const jsonData = JSON.parse(line.slice(6));
              const text = jsonData.candidates?.[0]?.content?.parts?.[0]?.text;
              if (text) {
                fullText += text;
              }
            } catch {
              // Ignore parsing errors
            }
          }
        }
      }
    }

    const emotion = fullText.trim().toLowerCase();
    const validEmotions: EmotionType[] = ['happy', 'sad', 'angry', 'surprised', 'fearful', 'neutral'];

    if (validEmotions.includes(emotion as EmotionType)) {
      return emotion as EmotionType;
    }

    return 'neutral';
  } catch (error) {
    console.error('Error analyzing emotion:', error);
    return 'neutral';
  }
}

export async function textToSpeech(text: string, voice = 'heart'): Promise<Blob> {
  try {
    const response = await axios.post(
      TTS_API_URL,
      {
        input: text,
        voice,
        response_format: 'mp3',
      },
      {
        headers: {
          'Authorization': `Bearer ${STT_API_KEY}`,
          'Content-Type': 'application/json',
        },
        responseType: 'blob',
      }
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.data?.status === 999) {
      throw new Error(error.response.data.msg);
    }
    throw new Error('Failed to generate speech. Please try again.');
  }
}
