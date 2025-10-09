import { Menu, User, AlertCircle, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BottomNav } from '@/components/BottomNav';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from '@/components/ui/input';

export default function Schedule() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-md mx-auto flex items-center justify-between p-4">
          <Button variant="ghost" size="icon">
            <Menu size={24} />
          </Button>
          
          <h1 className="text-xl font-bold">Programación</h1>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User size={24} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem disabled>
                {user?.name}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={logout}>
                Cerrar sesión
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        <h2 className="text-xl font-semibold mb-4">Medicamentos programados</h2>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Select>
            <SelectTrigger className="h-12">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="activo">Activo</SelectItem>
              <SelectItem value="pausado">Pausado</SelectItem>
              <SelectItem value="completado">Completado</SelectItem>
            </SelectContent>
          </Select>

          <Input
            type="date"
            className="h-12"
            placeholder="Fecha"
          />
        </div>

        <Select>
          <SelectTrigger className="h-12 mb-6">
            <SelectValue placeholder="Cali, 760001" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="cali">Cali, 760001</SelectItem>
            <SelectItem value="bogota">Bogotá, 110111</SelectItem>
            <SelectItem value="medellin">Medellín, 050001</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-4">
            <AlertCircle size={48} className="text-muted-foreground" />
          </div>
          <p className="text-muted-foreground text-lg text-center">
            No hay productos programados
          </p>
          <Button onClick={() => navigate('/medications')} className="mt-6" size="lg">
            Explorar medicamentos
          </Button>
        </div>
      </main>

      <Button
        onClick={() => navigate('/chat')}
        size="icon"
        className="fixed bottom-24 right-6 h-14 w-14 rounded-full shadow-lg z-40"
      >
        <MessageCircle size={24} />
      </Button>

      <BottomNav />
    </div>
  );
}
