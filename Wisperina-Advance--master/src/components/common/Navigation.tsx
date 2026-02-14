import { Link, useLocation } from 'react-router';
import { Home, History } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navigation() {
  const location = useLocation();

  if (location.pathname === '/analysis') {
    return null;
  }

  return (
    <nav className="fixed top-6 right-6 z-50 flex gap-2">
      {location.pathname !== '/' && (
        <Button
          asChild
          variant="outline"
          size="icon"
          className="glow-border"
        >
          <Link to="/">
            <Home className="w-4 h-4" />
          </Link>
        </Button>
      )}
      {location.pathname !== '/history' && (
        <Button
          asChild
          variant="outline"
          size="icon"
          className="glow-border"
        >
          <Link to="/history">
            <History className="w-4 h-4" />
          </Link>
        </Button>
      )}
    </nav>
  );
}
