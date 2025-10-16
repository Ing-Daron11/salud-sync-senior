import { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ScheduledMedication } from '@/contexts/ScheduleContext';

interface EditDeliveryModalProps {
  isOpen: boolean;
  onClose: () => void;
  medication: ScheduledMedication | null;
  onSave: (medicationId: string, deliveryDay: number) => void;
}

export function EditDeliveryModal({ isOpen, onClose, medication, onSave }: EditDeliveryModalProps) {
  const [deliveryDay, setDeliveryDay] = useState<number>(medication?.deliveryDay || 1);

  const handleSave = () => {
    if (medication) {
      onSave(medication.id, deliveryDay);
      onClose();
    }
  };

  if (!medication) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Editar Entrega - {medication.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Información actual */}
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Configuración actual:</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Medicamento:</span>
                <span className="font-medium">{medication.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Cantidad:</span>
                <span className="font-medium">{medication.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span>Día actual:</span>
                <span className="font-medium">Día {medication.deliveryDay}</span>
              </div>
            </div>
          </div>

          {/* Día de entrega */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Nuevo día de entrega mensual</Label>
            <RadioGroup value={deliveryDay.toString()} onValueChange={(value) => setDeliveryDay(parseInt(value))}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="1" id="edit-day-1" />
                <Label htmlFor="edit-day-1" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Día 1 de cada mes
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="15" id="edit-day-15" />
                <Label htmlFor="edit-day-15" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Día 15 de cada mes
                </Label>
              </div>
            </RadioGroup>
          </div>

          {deliveryDay !== medication.deliveryDay && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                <strong>Cambio detectado:</strong> La entrega cambiará del día {medication.deliveryDay} al día {deliveryDay} de cada mes.
              </p>
            </div>
          )}
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button 
            onClick={handleSave}
            disabled={deliveryDay === medication.deliveryDay}
            className="flex-1"
          >
            Guardar Cambios
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
