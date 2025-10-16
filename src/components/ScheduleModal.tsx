import { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import { useSchedule } from '@/contexts/ScheduleContext';
import { useCart } from '@/contexts/CartContext';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function ScheduleModal({ isOpen, onClose, onSuccess }: ScheduleModalProps) {
  const [deliveryDay, setDeliveryDay] = useState<number>(1);
  const [startDate, setStartDate] = useState<string>('');
  const { scheduleMedication } = useSchedule();
  const { items, clearCart } = useCart();

  const handleSchedule = () => {
    if (!startDate) {
      return;
    }

    // Programar cada medicamento del carrito
    items.forEach(item => {
      scheduleMedication({
        medicationId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        deliveryDay,
        startDate,
      });
    });

    // Limpiar el carrito después de programar
    clearCart();
    onSuccess();
    onClose();
  };

  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Programar Medicamentos
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Resumen del pedido */}
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Medicamentos a programar:</h3>
            <div className="space-y-1">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.name} x{item.quantity}</span>
                  <span>${(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-2 mt-2 flex justify-between font-semibold">
              <span>Total:</span>
              <span>${totalPrice.toLocaleString()}</span>
            </div>
          </div>

          {/* Día de entrega */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Día de entrega mensual</Label>
            <RadioGroup value={deliveryDay.toString()} onValueChange={(value) => setDeliveryDay(parseInt(value))}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="1" id="day-1" />
                <Label htmlFor="day-1" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Día 1 de cada mes
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="15" id="day-15" />
                <Label htmlFor="day-15" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Día 15 de cada mes
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Fecha de inicio */}
          <div className="space-y-2">
            <Label htmlFor="start-date" className="text-base font-semibold">
              Fecha de inicio
            </Label>
            <Input
              id="start-date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="h-12"
            />
            <p className="text-sm text-muted-foreground">
              La primera entrega será el día {deliveryDay} del mes seleccionado
            </p>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button 
            onClick={handleSchedule}
            disabled={!startDate}
            className="flex-1"
          >
            Programar Medicamentos
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
