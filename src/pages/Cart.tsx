import { useState } from 'react';
import { ShoppingCart, Trash2, Calendar, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { ScheduleModal } from '@/components/ScheduleModal';

export default function Cart() {
  const { items, removeFromCart, clearCart, totalItems } = useCart();
  const navigate = useNavigate();
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleQuantityChange = (id: string, change: number) => {
    // Esta funcionalidad se puede implementar más adelante
    // Por ahora solo permitimos agregar/remover completamente
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background pb-20">
        <header className="bg-card border-b border-border sticky top-0 z-40">
          <div className="max-w-md mx-auto flex items-center justify-between p-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate(-1)}
            >
              ←
            </Button>
            <h1 className="text-xl font-bold">Carrito</h1>
            <div className="w-10" />
          </div>
        </header>

        <main className="max-w-md mx-auto p-4">
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">Tu carrito está vacío</h2>
            <p className="text-muted-foreground mb-6">
              Agrega algunos medicamentos para comenzar tu compra
            </p>
            <Button onClick={() => navigate('/medications')}>
              Ver Medicamentos
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-md mx-auto flex items-center justify-between p-4">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate(-1)}
          >
            ←
          </Button>
          <h1 className="text-xl font-bold">Carrito ({totalItems})</h1>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={clearCart}
            className="text-destructive"
          >
            Limpiar
          </Button>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-4">
        {items.map((item) => (
          <Card key={item.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    ${item.price.toLocaleString()} c/u
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-sm">Cantidad: {item.quantity}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <p className="font-bold text-lg">
                    ${(item.price * item.quantity).toLocaleString()}
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFromCart(item.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <Card>
          <CardHeader>
            <CardTitle>Resumen del pedido</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span>Subtotal ({totalItems} items)</span>
              <span>${totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Envío</span>
              <span className="text-green-600">Gratis</span>
            </div>
            <Separator />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>${totalPrice.toLocaleString()}</span>
            </div>
            
            <div className="flex gap-3 mt-4">
              <Button 
                variant="outline"
                className="flex-1" 
                size="lg"
                onClick={() => setIsScheduleModalOpen(true)}
              >
                <Calendar className="mr-2 h-5 w-5" />
                Programar
              </Button>
              <Button 
                className="flex-1" 
                size="lg"
                onClick={() => {
                  // Aquí se puede implementar la lógica de checkout
                  alert('Funcionalidad de checkout en desarrollo');
                }}
              >
                <CreditCard className="mr-2 h-5 w-5" />
                Comprar
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>

      <ScheduleModal 
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        onSuccess={() => {
          // Opcional: mostrar mensaje de éxito o redirigir
          navigate('/schedule');
        }}
      />
    </div>
  );
}
