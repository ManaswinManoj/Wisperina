# Wisperina - Audio/Video Analysis System

## Overview

Wisperina is a Matrix-themed intelligent audio and video analysis tool that transcribes speech, identifies speakers, detects emotions, and provides visual insights through interactive timelines and charts.

## Features

### 🎤 Speech-to-Text Conversion
- Automatically transcribe speech content from audio and video files
- Support for multiple formats: MP3, WAV, FLAC, AAC, OGG, M4A, MP4, AVI, MOV, WEBM
- Word-level timestamps for precise navigation
- Maximum file size: 100MB

### 👥 Speaker Identification
- Detect and distinguish different speakers in conversations
- Label each speech segment with the corresponding speaker
- Track speaker participation throughout the recording
- **Edit speaker names** with custom labels
- **Apply default naming convention** automatically:
  - 1 speaker: Pratik
  - 2 speakers: Feva, Pratik
  - 3 speakers: Sharon, Feva, Pratik
  - 4+ speakers: Sharon, Feva, Pratik, Speaker 4 (unidentified voice), etc.

### 😊 Emotion Analysis
- AI-powered emotion detection using Large Language Models
- Six emotion categories: Happy, Sad, Angry, Surprised, Fearful, Neutral
- Emotion markers on timeline for visual representation
- Per-speaker emotion statistics

### 📊 Visual Insights
- **Interactive Timeline**: Click any moment to jump to that position in playback
- **Emotion Charts**: Pie charts and bar graphs showing emotion distribution
- **Speaker Statistics**: Breakdown of emotions per speaker
- **Synchronized Transcript**: Auto-scrolling transcript synced with media playback

### 🔊 Text-to-Speech
- Convert transcript text back to speech
- Download generated audio files
- High-quality voice synthesis

### 📝 Analysis History
- Automatically save all completed analyses
- Quick access to past analyzed files
- View file details: name, duration, date, segment count
- Delete unwanted history items

### 📤 Export Transcript
- **Export as Text**: Download a formatted text file with speaker names, timestamps, and emotions
- **Export as JSON**: Download complete analysis data including all metadata
- Corrected speaker names are included in exports
- Perfect for documentation and sharing

## User Interface

### Matrix-Inspired Design
- **Color Scheme**: Neon green (#00FF41) on dark background (#0D0208)
- **Visual Effects**: Glowing borders, cyberpunk styling, grid overlay patterns
- **Typography**: Monospace fonts for technical elements
- **Emotion Colors**:
  - 😊 Happy: Bright Green
  - 😢 Sad: Cyan
  - 😠 Angry: Red
  - 😲 Surprised: Yellow
  - 😨 Fearful: Magenta
  - 😐 Neutral: Dim Green

## How to Use

### 1. Upload File
- Navigate to the home page
- Drag and drop an audio or video file, or click to browse
- Supported formats are automatically validated
- Click "Start Analysis" to begin processing

### 2. Analysis Process
The system will:
1. Transcribe the audio (20-50% progress)
2. Identify speakers automatically
3. Analyze emotions for each segment (50-80% progress)
4. Generate statistics and visualizations (80-100% progress)

### 3. View Results
Once analysis is complete, you'll see:
- **Media Player**: Play/pause, seek, and control playback
- **Timeline**: Visual representation of speakers and emotions
- **Transcript**: Full text with speaker labels and emotion tags
- **Emotion Charts**: Statistical breakdown of emotions
- **Text-to-Speech**: Generate audio from transcript

### 4. Navigate Timeline
- Click any segment on the timeline to jump to that moment
- The transcript auto-scrolls to show the current segment
- Active segments are highlighted with glowing borders

### 5. Access History
- Click the History icon in the top-right corner
- View all past analyses
- Click "View Analysis" to revisit results
- Delete unwanted items with the trash icon

### 6. Edit Speaker Names
- In the Analysis page, find the **Speaker Names** panel on the right
- Click the edit icon (✏️) next to any speaker name
- Type the new name and press Enter or click the checkmark
- Click **Apply Default Names** to use the standard naming convention:
  - 1 speaker: Pratik
  - 2 speakers: Feva, Pratik
  - 3 speakers: Sharon, Feva, Pratik
  - 4+ speakers: Sharon, Feva, Pratik, Speaker 4 (unidentified voice), etc.
- Updated names appear throughout the transcript and charts

### 7. Export Transcript
- After editing speaker names, use the **Export Transcript** panel
- Choose **Export as Text** for a readable formatted transcript
- Choose **Export as JSON** for complete analysis data with metadata
- Files are downloaded with corrected speaker names

## Technical Details

### APIs Used
1. **Speech-to-Text API**: Transcribes audio with speaker identification
2. **Large Language Model API**: Analyzes emotions from text
3. **Text-to-Speech API**: Generates audio from text

### Data Storage
- All analysis results are stored locally in browser localStorage
- No server-side storage required
- History limited to 50 most recent analyses
- File URLs are created as temporary object URLs

### Performance
- Supports files up to 100MB
- Analysis time depends on file duration (typically 1-3 minutes for a 5-minute audio)
- Emotion analysis processes each segment individually for accuracy

## Tips for Best Results

1. **Audio Quality**: Use clear audio with minimal background noise
2. **Speaker Separation**: Works best with distinct speakers
3. **File Size**: Smaller files process faster
4. **Format**: MP3 and WAV formats are recommended for audio
5. **Internet Connection**: Required for API calls during analysis

## Troubleshooting

### Analysis Failed
- Check your internet connection
- Ensure file format is supported
- Verify file size is under 100MB
- Try a different file

### No Speakers Detected
- The audio may have only one speaker
- Background noise might interfere with detection
- Try audio with clearer speaker separation

### Emotion Analysis Inaccurate
- Emotion detection is based on text analysis
- Short segments may have less accurate results
- Context matters for emotion interpretation

## Privacy & Security

- All processing happens through secure API endpoints
- Files are processed temporarily and not stored on servers
- Analysis results are stored only in your browser
- Clear browser data to remove all history

## Browser Compatibility

- Chrome/Edge: Fully supported
- Firefox: Fully supported
- Safari: Fully supported
- Mobile browsers: Supported with responsive design

## Future Enhancements

Potential features for future versions:
- Export analysis results as PDF/JSON
- Custom emotion categories
- Multi-language support
- Batch processing
- Cloud storage integration
- Collaborative analysis sharing

---

**Wisperina** - Powered by AI for intelligent audio and video analysis
