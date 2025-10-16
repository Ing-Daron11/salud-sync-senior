import { useState } from 'react';
import { Menu, User, AlertCircle, MessageCircle, ShoppingCart, Calendar, Trash2, Pause, Play, Search, Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { BottomNav } from '@/components/BottomNav';
import { EditDeliveryModal } from '@/components/EditDeliveryModal';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useSchedule } from '@/contexts/ScheduleContext';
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

export default function Schedule() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const { scheduledMedications, removeScheduledMedication, updateScheduledMedication } = useSchedule();
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedMedication, setSelectedMedication] = useState<any>(null);

  // Filtrar medicamentos
  const filteredMedications = scheduledMedications.filter(medication => {
    const matchesSearch = medication.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'active' && medication.isActive) ||
      (statusFilter === 'paused' && !medication.isActive);
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-md mx-auto flex items-center justify-between p-4">
          <Button variant="ghost" size="icon" className="hover:bg-primary hover:text-primary-foreground">
            <Menu size={24} />
          </Button>
          
          <h1 className="text-xl font-bold">Programación</h1>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate('/cart')}
              className="relative hover:bg-primary hover:text-primary-foreground"
            >
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-primary hover:text-primary-foreground">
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
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        <h2 className="text-xl font-semibold mb-4">Medicamentos programados</h2>
        
        {/* Búsqueda */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
          <Input
            type="text"
            placeholder="Buscar medicamentos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 text-base"
          />
        </div>

        {/* Filtro de estado */}
        <div className="mb-6">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-12">
              <SelectValue placeholder="Filtrar por estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="active">Activo</SelectItem>
              <SelectItem value="paused">Pausado</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {scheduledMedications.length === 0 ? (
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
        ) : filteredMedications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-4">
              <Search size={48} className="text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-lg text-center">
              No se encontraron medicamentos
            </p>
            <p className="text-muted-foreground text-sm text-center mt-2">
              Intenta con otros términos de búsqueda o filtros
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMedications.map((medication) => (
              <Card key={medication.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{medication.name}</CardTitle>
                    <Badge variant={medication.isActive ? "default" : "secondary"}>
                      {medication.isActive ? "Activo" : "Pausado"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Entrega el día {medication.deliveryDay} de cada mes</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Cantidad: {medication.quantity}</p>
                      <p className="font-semibold">${medication.price.toLocaleString()} c/u</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Total mensual</p>
                      <p className="font-bold text-lg">
                        ${(medication.price * medication.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedMedication(medication);
                        setIsEditModalOpen(true);
                      }}
                      className="flex-1"
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      Editar
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateScheduledMedication(medication.id, { 
                        isActive: !medication.isActive 
                      })}
                      className="flex-1"
                    >
                      {medication.isActive ? (
                        <>
                          <Pause className="mr-2 h-4 w-4" />
                          Pausar
                        </>
                      ) : (
                        <>
                          <Play className="mr-2 h-4 w-4" />
                          Reanudar
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeScheduledMedication(medication.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Button
        onClick={() => navigate('/chat')}
        size="icon"
        className="fixed bottom-24 right-6 h-14 w-14 rounded-full shadow-lg z-40"
      >
        <MessageCircle size={24} />
      </Button>

      <BottomNav />

      <EditDeliveryModal 
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedMedication(null);
        }}
        medication={selectedMedication}
        onSave={(medicationId, deliveryDay) => {
          updateScheduledMedication(medicationId, { deliveryDay });
        }}
      />
    </div>
  );
}
