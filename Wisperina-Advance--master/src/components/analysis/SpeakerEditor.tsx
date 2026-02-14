import { useState } from 'react';
import { Edit2, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAnalysis } from '@/contexts/AnalysisContext';
import { useToast } from '@/hooks/use-toast';

const getDefaultNames = (speakerCount: number): string[] => {
  if (speakerCount === 1) {
    return ['Pratik'];
  }
  if (speakerCount === 2) {
    return ['Feva', 'Pratik'];
  }
  if (speakerCount === 3) {
    return ['Sharon', 'Feva', 'Pratik'];
  }
  const names = ['Sharon', 'Feva', 'Pratik'];
  for (let i = 4; i <= speakerCount; i++) {
    names.push(`Speaker ${i} (unidentified voice)`);
  }
  return names;
};

export function SpeakerEditor() {
  const { currentAnalysis, updateSpeakerNames } = useAnalysis();
  const { toast } = useToast();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  if (!currentAnalysis) {
    return null;
  }

  const handleStartEdit = (speakerId: string, currentName: string) => {
    setEditingId(speakerId);
    setEditValue(currentName);
  };

  const handleSave = () => {
    if (editingId && editValue.trim()) {
      updateSpeakerNames(editingId, editValue.trim());
      toast({
        title: 'Speaker name updated',
        description: `Speaker renamed to "${editValue.trim()}"`,
      });
      setEditingId(null);
      setEditValue('');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditValue('');
  };

  const handleApplyDefaults = () => {
    const speakers = currentAnalysis.speakers;
    const defaultNames = getDefaultNames(speakers.length);

    speakers.forEach((speaker, index) => {
      updateSpeakerNames(speaker.id, defaultNames[index]);
    });

    toast({
      title: 'Default names applied',
      description: 'Speaker names have been updated with default values',
    });
  };

  return (
    <Card className="border-2 glow-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="glow-text">Speaker Names</CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={handleApplyDefaults}
            className="text-xs"
          >
            Apply Default Names
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {currentAnalysis.speakers.map((speaker) => (
            <div
              key={speaker.id}
              className="flex items-center gap-2 p-3 rounded-sm border border-border bg-muted/50"
            >
              {editingId === speaker.id ? (
                <>
                  <Input
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSave();
                      if (e.key === 'Escape') handleCancel();
                    }}
                    className="flex-1"
                    autoFocus
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={handleSave}
                    className="h-8 w-8"
                  >
                    <Check className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={handleCancel}
                    className="h-8 w-8"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </>
              ) : (
                <>
                  <div className="flex-1">
                    <div className="font-bold text-sm">{speaker.label}</div>
                    <div className="text-xs text-muted-foreground">
                      {speaker.segments.length} segments
                    </div>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleStartEdit(speaker.id, speaker.label)}
                    className="h-8 w-8"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                </>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
