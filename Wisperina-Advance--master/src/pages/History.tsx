import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Trash2, FileAudio, FileVideo } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useAnalysis } from '@/contexts/AnalysisContext';
import type { HistoryItem } from '@/types/types';

export default function History() {
  const navigate = useNavigate();
  const { currentAnalysis } = useAnalysis();
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const stored = localStorage.getItem('wisperina_history');
    if (stored) {
      setHistory(JSON.parse(stored));
    }
  };

  const handleDelete = (id: string) => {
    const updated = history.filter((item) => item.id !== id);
    setHistory(updated);
    localStorage.setItem('wisperina_history', JSON.stringify(updated));
  };

  const handleView = (item: HistoryItem) => {
    if (currentAnalysis?.id === item.id) {
      navigate('/analysis');
    } else {
      navigate('/');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen matrix-grid p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate('/')}
            className="glow-border"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold glow-text">ANALYSIS HISTORY</h1>
            <p className="text-sm text-muted-foreground">View and manage past analyses</p>
          </div>
        </div>

        {history.length === 0 ? (
          <Card className="border-2 glow-border">
            <CardContent className="p-12 text-center">
              <p className="text-lg text-muted-foreground">No analysis history yet</p>
              <p className="text-sm text-muted-foreground mt-2">
                Upload a file to start your first analysis
              </p>
              <Button
                onClick={() => navigate('/')}
                className="mt-4 glow-border"
              >
                Upload File
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {history.map((item) => (
              <Card key={item.id} className="border-2 glow-border hover:bg-primary/5 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    {item.fileType === 'video' ? (
                      <FileVideo className="w-8 h-8 text-primary" />
                    ) : (
                      <FileAudio className="w-8 h-8 text-primary" />
                    )}
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Analysis</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this analysis? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDelete(item.id)}>
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>

                  <h3 className="font-bold text-sm mb-2 truncate" title={item.fileName}>
                    {item.fileName}
                  </h3>

                  <div className="space-y-1 text-xs text-muted-foreground mb-4">
                    <p>Duration: {formatDuration(item.duration)}</p>
                    <p>Date: {formatDate(item.createdAt)}</p>
                    <p>Segments: {item.analysisResult.transcript.length}</p>
                  </div>

                  <Button
                    onClick={() => handleView(item)}
                    size="sm"
                    className="w-full glow-border"
                  >
                    View Analysis
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
