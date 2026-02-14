# Speaker Name Editing & Export Feature

## Overview

Wisperina now includes powerful speaker name editing and transcript export capabilities, allowing you to correct speaker labels and download formatted transcripts with your custom naming.

## New Features

### 1. Speaker Name Editor

**Location**: Analysis page, right panel (top card)

**Capabilities**:
- ✏️ **Edit Individual Names**: Click the edit icon next to any speaker to rename them
- 🎯 **Apply Default Names**: One-click button to apply standard naming convention
- 💾 **Auto-Save**: Changes are saved immediately and persist in history
- 🔄 **Live Updates**: Names update throughout the entire interface instantly

**Default Naming Convention**:
```
1 speaker  → Pratik
2 speakers → Feva, Pratik
3 speakers → Sharon, Feva, Pratik
4 speakers → Sharon, Feva, Pratik, Speaker 4 (unidentified voice)
5 speakers → Sharon, Feva, Pratik, Speaker 4 (unidentified voice), Speaker 5 (unidentified voice)
...and so on
```

### 2. Export Transcript

**Location**: Analysis page, right panel (below Speaker Names)

**Export Formats**:

#### Text Format (.txt)
```
WISPERINA TRANSCRIPT
File: conversation.mp3
Duration: 05:23
Date: 12/19/2024, 5:45:30 PM

============================================================

Sharon [happy] [00:05]:
Hello everyone, welcome to today's meeting.

Feva [neutral] [00:12]:
Thanks for having me. I'm excited to discuss the project.

Pratik [surprised] [00:20]:
Wow, I didn't expect so many people to join!
```

#### JSON Format (.json)
```json
{
  "fileName": "conversation.mp3",
  "duration": 323,
  "createdAt": "2024-12-19T17:45:30.000Z",
  "speakers": [
    { "id": "speaker_0", "label": "Sharon", "segments": [...] },
    { "id": "speaker_1", "label": "Feva", "segments": [...] },
    { "id": "speaker_2", "label": "Pratik", "segments": [...] }
  ],
  "transcript": [
    {
      "speaker": "Sharon",
      "text": "Hello everyone, welcome to today's meeting.",
      "start": 5.2,
      "end": 8.7,
      "emotion": "happy"
    }
  ],
  "emotionStats": {...},
  "speakerEmotionStats": [...]
}
```

## How to Use

### Editing Speaker Names

1. **Navigate to Analysis Page**
   - Upload and analyze a file, or open from history

2. **Find the Speaker Names Panel**
   - Located in the right sidebar, top card
   - Shows all detected speakers with segment counts

3. **Edit Individual Names**
   - Click the ✏️ edit icon next to any speaker
   - Type the new name
   - Press Enter or click ✓ to save
   - Press Escape or click ✗ to cancel

4. **Apply Default Names (Quick Method)**
   - Click "Apply Default Names" button
   - All speakers are renamed according to the convention
   - Perfect for standardizing multiple analyses

### Exporting Transcripts

1. **Edit Speaker Names First** (Optional but recommended)
   - Correct any speaker labels before exporting
   - Exported files will include your custom names

2. **Choose Export Format**
   - **Text**: Human-readable format, great for documentation
   - **JSON**: Machine-readable format, includes all metadata

3. **Download**
   - Click the export button
   - File downloads automatically
   - Filename includes original file name

## Use Cases

### 1. Meeting Transcription
```
Before: Speaker 0, Speaker 1, Speaker 2
After:  Sarah (CEO), Mike (CTO), Lisa (Designer)
Export: Professional meeting minutes with correct names
```

### 2. Interview Analysis
```
Before: Speaker 0, Speaker 1
After:  Interviewer, Candidate
Export: Clean transcript for HR records
```

### 3. Podcast Editing
```
Before: Speaker 0, Speaker 1, Speaker 2
After:  Host, Guest 1, Guest 2
Export: Show notes with speaker identification
```

### 4. Research & Analysis
```
Before: Speaker 0, Speaker 1, Speaker 2, Speaker 3
After:  Sharon, Feva, Pratik, Speaker 4 (unidentified voice)
Export: JSON data for further processing
```

## Technical Details

### Data Persistence
- Speaker name changes are saved to localStorage
- Changes persist across page refreshes
- History items are updated with new names
- No data is sent to external servers

### Real-Time Updates
When you change a speaker name:
1. **Transcript Display**: All segments update immediately
2. **Timeline**: Speaker labels update on hover
3. **Emotion Charts**: Chart legends update
4. **Speaker Stats**: Statistics panel updates
5. **History**: Saved analysis reflects changes

### Export File Naming
- Text: `{original_filename}_transcript.txt`
- JSON: `{original_filename}_analysis.json`

Example:
- Original: `meeting_2024.mp3`
- Text export: `meeting_2024.mp3_transcript.txt`
- JSON export: `meeting_2024.mp3_analysis.json`

## Tips & Best Practices

### 1. Edit Before Sharing
Always correct speaker names before exporting if you plan to share the transcript with others.

### 2. Use Consistent Naming
If analyzing multiple files from the same conversation series, use consistent names across all analyses.

### 3. Default Names for Quick Processing
Use "Apply Default Names" when you need to quickly standardize speaker labels across multiple analyses.

### 4. JSON for Automation
Export as JSON if you plan to process the data programmatically or import into other tools.

### 5. Text for Documentation
Export as Text for human-readable documentation, reports, or meeting minutes.

## Keyboard Shortcuts

When editing speaker names:
- **Enter**: Save changes
- **Escape**: Cancel editing
- **Tab**: (Future) Navigate to next speaker

## Future Enhancements

Potential improvements for future versions:
- Bulk rename multiple speakers at once
- Import/export speaker name mappings
- Speaker name templates for common scenarios
- Merge/split speaker segments
- Custom export templates
- PDF export with formatting

---

**Wisperina** - Now with professional speaker editing and export capabilities!
