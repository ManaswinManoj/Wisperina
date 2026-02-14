# Speaker Name Display Fix

## Issue
The transcript was showing speaker IDs (e.g., "SPEAKER_03", "SPEAKER_00") instead of the custom names assigned by users.

## Root Cause
The `TranscriptDisplay` component was directly displaying `segment.speaker`, which contains the speaker ID, not the speaker label. The speaker labels are stored in the `speakers` array in the analysis result.

## Solution
Implemented a lookup function in all components that display speaker names to resolve the speaker ID to the actual speaker label.

## Changes Made

### 1. TranscriptDisplay Component
**File**: `src/components/analysis/TranscriptDisplay.tsx`

Added `getSpeakerLabel` function:
```typescript
const getSpeakerLabel = (speakerId: string) => {
  const speaker = currentAnalysis.speakers.find((s) => s.id === speakerId);
  return speaker?.label || speakerId;
};
```

Now displays: `{speakerLabel}` instead of `{segment.speaker}`

### 2. Timeline Component
**File**: `src/components/analysis/Timeline.tsx`

Added the same `getSpeakerLabel` function and updated the tooltip to show the correct speaker name.

### 3. ExportTranscript Component
**File**: `src/components/analysis/ExportTranscript.tsx`

Added `getSpeakerLabel` function to both export formats:
- Text export now shows custom speaker names
- JSON export now includes custom speaker names

### 4. AnalysisContext Update
**File**: `src/contexts/AnalysisContext.tsx`

Fixed the `updateSpeakerNames` function to:
- Only update the `speakers` array (not the transcript segments)
- Keep `segment.speaker` as the speaker ID for lookup purposes
- Update `speakerEmotionStats` with the new speaker label

## Data Structure

### Before (Incorrect Approach)
```typescript
// Transcript segment
{
  speaker: "Sharon",  // ❌ Directly storing the label
  text: "Hello",
  ...
}
```

### After (Correct Approach)
```typescript
// Transcript segment
{
  speaker: "SPEAKER_00",  // ✅ Storing the ID for lookup
  text: "Hello",
  ...
}

// Speakers array
[
  {
    id: "SPEAKER_00",
    label: "Sharon",  // ✅ Label stored here
    segments: [...]
  }
]
```

## How It Works Now

1. **Storage**: Speaker IDs remain in transcript segments
2. **Lookup**: Components look up the speaker label from the speakers array
3. **Display**: Custom names are shown throughout the UI
4. **Updates**: When you change a speaker name, only the speakers array is updated
5. **Persistence**: Changes are saved to localStorage and persist across sessions

## Benefits

- **Separation of Concerns**: IDs for data structure, labels for display
- **Consistency**: Single source of truth for speaker names
- **Flexibility**: Easy to change speaker names without modifying all segments
- **Performance**: No need to update hundreds of transcript segments

## Testing

To verify the fix works:

1. Upload and analyze a file
2. Edit a speaker name in the Speaker Names panel
3. Check that the new name appears in:
   - ✅ Transcript display
   - ✅ Timeline tooltips
   - ✅ Exported text files
   - ✅ Exported JSON files
   - ✅ Emotion charts (if applicable)

## Future Improvements

- Add speaker color coding for visual distinction
- Show speaker avatars or icons
- Add speaker merge/split functionality
- Implement speaker name autocomplete from history
