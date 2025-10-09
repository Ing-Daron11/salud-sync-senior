import { Home, Clock, Pill } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function BottomNav() {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="max-w-md mx-auto flex justify-around items-center h-16 px-4">
        <Link
          to="/schedule"
          className={cn(
            "flex flex-col items-center gap-1 px-4 py-2 transition-colors",
            isActive('/schedule') ? 'text-primary' : 'text-muted-foreground'
          )}
        >
          <Clock size={24} />
          <span className="text-xs font-medium">Programación</span>
        </Link>
        
        <Link
          to="/home"
          className={cn(
            "flex flex-col items-center gap-1 px-4 py-2 transition-colors",
            isActive('/home') ? 'text-primary' : 'text-muted-foreground'
          )}
        >
          <Home size={24} />
          <span className="text-xs font-medium">Inicio</span>
        </Link>
        
        <Link
          to="/medications"
          className={cn(
            "flex flex-col items-center gap-1 px-4 py-2 transition-colors",
            isActive('/medications') ? 'text-primary' : 'text-muted-foreground'
          )}
        >
          <Pill size={24} />
          <span className="text-xs font-medium">Medicamentos</span>
        </Link>
      </div>
    </nav>
  );
}
