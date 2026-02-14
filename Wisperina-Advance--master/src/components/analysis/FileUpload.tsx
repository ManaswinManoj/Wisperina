import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileAudio, FileVideo } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

const ACCEPTED_FORMATS = {
  'audio/mpeg': ['.mp3'],
  'audio/wav': ['.wav'],
  'audio/flac': ['.flac'],
  'audio/aac': ['.aac'],
  'audio/ogg': ['.ogg'],
  'audio/m4a': ['.m4a'],
  'video/mp4': ['.mp4'],
  'video/mpeg': ['.mpeg'],
  'video/quicktime': ['.mov'],
  'video/x-msvideo': ['.avi'],
  'video/webm': ['.webm'],
};

const MAX_FILE_SIZE = 100 * 1024 * 1024;

export function FileUpload({ onFileSelect, disabled }: FileUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { toast } = useToast();

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];

        if (file.size > MAX_FILE_SIZE) {
          toast({
            title: 'File too large',
            description: 'Please select a file smaller than 100MB.',
            variant: 'destructive',
          });
          return;
        }

        setSelectedFile(file);
      }
    },
    [toast]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_FORMATS,
    maxFiles: 1,
    disabled,
  });

  const handleAnalyze = () => {
    if (selectedFile) {
      onFileSelect(selectedFile);
    }
  };

  const getFileIcon = () => {
    if (!selectedFile) return <Upload className="w-16 h-16 mb-4" />;
    return selectedFile.type.startsWith('video/') ? (
      <FileVideo className="w-16 h-16 mb-4" />
    ) : (
      <FileAudio className="w-16 h-16 mb-4" />
    );
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card className="border-2 glow-border">
        <CardContent className="p-8">
          <div
            {...getRootProps()}
            className={`
              border-2 border-dashed rounded-sm p-12 text-center cursor-pointer
              transition-all duration-300
              ${isDragActive ? 'border-primary bg-primary/10 glow-border' : 'border-border hover:border-primary/50'}
              ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center">
              {getFileIcon()}
              {isDragActive ? (
                <p className="text-lg glow-text">Drop the file here...</p>
              ) : selectedFile ? (
                <>
                  <p className="text-lg font-bold glow-text mb-2">{selectedFile.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </>
              ) : (
                <>
                  <p className="text-lg mb-2">Drag & drop audio/video file here</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    or click to select file
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Supported formats: MP3, WAV, FLAC, AAC, OGG, M4A, MP4, AVI, MOV, WEBM
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Max file size: 100MB
                  </p>
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {selectedFile && (
        <div className="flex justify-center">
          <Button
            onClick={handleAnalyze}
            disabled={disabled}
            size="lg"
            className="glow-border text-lg px-8"
          >
            Start Analysis
          </Button>
        </div>
      )}
    </div>
  );
}
