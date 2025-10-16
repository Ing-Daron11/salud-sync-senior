import { useState } from 'react';
import { Menu, User, MessageCircle, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BottomNav } from '@/components/BottomNav';
import { MedicationCard } from '@/components/MedicationCard';
import { medications } from '@/data/medications';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const promotions = [
  {
    id: 1,
    title: '15% de descuento',
    subtitle: 'EN PRODUCTOS SELECCIONADOS',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=400&fit=crop',
  },
  {
    id: 2,
    title: 'Envío gratis',
    subtitle: 'EN COMPRAS MAYORES A $100.000',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&h=400&fit=crop',
  },
  {
    id: 3,
    title: '2x1 en vitaminas',
    subtitle: 'VÁLIDO HASTA FIN DE MES',
    image: 'https://images.unsplash.com/photo-1550572017-4a1f2d8e8d45?w=800&h=400&fit=crop',
  },
];

export default function Home() {
  const [currentPromo, setCurrentPromo] = useState(0);
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  
  const recentMedications = medications.slice(0, 4);

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-md mx-auto flex items-center justify-between p-4">
          <Button variant="ghost" size="icon" className="hover:bg-primary hover:text-primary-foreground">
            <Menu size={24} />
          </Button>
          
          <h1 className="text-xl font-bold">SaludSync</h1>
          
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

      <main className="max-w-md mx-auto">
        <div className="relative mb-6 overflow-hidden">
          <div className="flex transition-transform duration-300" style={{ transform: `translateX(-${currentPromo * 100}%)` }}>
            {promotions.map((promo) => (
              <div key={promo.id} className="min-w-full relative">
                <div className="relative h-48 bg-gradient-to-r from-primary to-secondary">
                  <img
                    src={promo.image}
                    alt={promo.title}
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                    <h2 className="text-4xl font-bold mb-2">{promo.title}</h2>
                    <p className="text-sm font-medium">{promo.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {promotions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPromo(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentPromo === index ? 'bg-white w-6' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        <section className="px-4 mb-6">
          <h2 className="text-2xl font-bold mb-4">Agregados recientemente</h2>
          <div className="grid grid-cols-2 gap-4">
            {recentMedications.map((medication) => (
              <MedicationCard key={medication.id} medication={medication} />
            ))}
          </div>
        </section>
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
