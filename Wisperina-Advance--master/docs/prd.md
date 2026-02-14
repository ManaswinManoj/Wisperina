# Wisperina Requirements Document

## 1. Tool Overview

### 1.1 Tool Name
Wisperina\n
### 1.2 Tool Description
An intelligent tool that analyzes audio and video files to transcribe speech, identify speakers, detect emotions, and provide visual insights through timelines and charts. Powered by large language models for enhanced analysis and text-to-speech capabilities.

## 2. Core Features

### 2.1 File Upload
- Support audio and video file uploads
- Accept common formats (MP3, WAV, MP4, AVI, etc.)
\n### 2.2 Speech-to-Text Conversion
- Automatically transcribe speech content from uploaded media files
- Display full transcript text\n\n### 2.3 Speaker Identification
- Detect and distinguish different speakers in the conversation
- Label each speech segment with corresponding speaker
- Apply consistent speaker naming convention:\n  - One speaker: label as 'Pratik'
  - Two speakers: label as 'Feva' and 'Pratik'
- Three speakers: label as 'Sharon', 'Feva', and 'Pratik'
  - Four or more speakers: first three as 'Sharon', 'Feva', 'Pratik', additional speakers as 'Speaker 4(unidentified voice)', 'Speaker 5 (unidentified voice)', etc.
- Correct any overlapping speaker labels in transcript
- Format output with each dialogue line prefixed by speaker name followed by colon and space (e.g., 'Pratik: Hello there.')
- Ensure clear separation between different speakers' turns

### 2.4 Emotion Analysis
- Utilize large language model to analyze word patterns and estimate emotions for each speech segment
- Emotion categories: happy, sad, angry, surprised, fearful, neutral
- Mark emotions on timeline\n\n### 2.5 Interactive Timeline
- Display conversation timeline with speakers and emotions marked
- Allow users to click any moment to jump to that position in media playback
- Sync transcript with media playback

### 2.6 Media Player
- Built-in media player for audio/video playback
- Synchronized with transcript display
- Support play, pause, and timeline navigation
\n### 2.7 Text-to-Speech
- Convert transcript text back to speech
- Allow users to listen to generated audio from text
\n### 2.8 Emotion Statistics
- Generate charts summarizing emotion distribution\n- Show emotion frequency per speaker
- Visual representation of overall emotion patterns
- Use screenshot.png as reference for emotion statistics chart style

### 2.9 Analysis History
- Save each completed analysis\n- History page to revisit past analyzed files
- Display file name, analysis date, and quick access to results

## 3. Full Transcript Text Example

The tool displays complete transcribed audio text with speaker labels, timestamps, and emotion tags. Example format:

**SPEAKER_03| 0:01| Neutral**
Phew, what a day.\n
**SPEAKER_00 | 0:03 | Neutral**
Busy.\n
**SPEAKER_03 | 0:04 | Sad**
Well, yeah. This new project is taking up all my time. I don't have time for anything else at the moment.

**SPEAKER_00 | 0:11 | Neutral**
Do you have anyone to help you?\n
**SPEAKER_03 | 0:13 | Sad**
I did, but she had to start work on another project. I'm looking for a new assistant, but in the meantime, I'm on my own.

**SPEAKER_00 | 0:21 | Neutral**
Well, let me know how it goes. If you can't find anyone, I might know someone.\n
All transcribed text is displayed in the transcript section with speaker identification, precise timestamps, and emotion labels for each segment.

## 4. Design Style

- Color Scheme: Matrix-inspired theme with neon green (#00FF41) as primary color on dark background (#0D0208), digital rain effect accents, emotion tags use matrix-style colors (bright green for happy, cyan for sad, red for angry, yellow for surprised, magenta for fearful, dim green for neutral)\n- Layout: Cyberpunk dashboard with left sidebar for history, main area for timeline and player, right panel for emotion charts, subtle grid overlay pattern
- Visual Details: Sharp angular corners, glowing borders with neon effect, cascading code-like animations for transitions, monospace font for technical elements, holographic-style icons\n- Chart Style: Wireframe-style charts with glowing lines, digital grid backgrounds, matrix-inspired data visualization with streaming number effects