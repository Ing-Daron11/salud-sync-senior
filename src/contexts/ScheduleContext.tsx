import { createContext, useContext, useState, ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';

export interface ScheduledMedication {
  id: string;
  medicationId: string;
  name: string;
  price: number;
  quantity: number;
  deliveryDay: number; // 1 o 15 del mes
  startDate: string; // Fecha de inicio
  isActive: boolean;
  createdAt: string;
}

interface ScheduleContextType {
  scheduledMedications: ScheduledMedication[];
  scheduleMedication: (medication: {
    medicationId: string;
    name: string;
    price: number;
    quantity: number;
    deliveryDay: number;
    startDate: string;
  }) => void;
  removeScheduledMedication: (id: string) => void;
  updateScheduledMedication: (id: string, updates: Partial<ScheduledMedication>) => void;
  clearScheduledMedications: () => void;
}

const ScheduleContext = createContext<ScheduleContextType | undefined>(undefined);

export function ScheduleProvider({ children }: { children: ReactNode }) {
  const [scheduledMedications, setScheduledMedications] = useState<ScheduledMedication[]>([]);
  const { toast } = useToast();

  const scheduleMedication = (medication: {
    medicationId: string;
    name: string;
    price: number;
    quantity: number;
    deliveryDay: number;
    startDate: string;
  }) => {
    const newScheduledMedication: ScheduledMedication = {
      id: `${medication.medicationId}-${Date.now()}`,
      medicationId: medication.medicationId,
      name: medication.name,
      price: medication.price,
      quantity: medication.quantity,
      deliveryDay: medication.deliveryDay,
      startDate: medication.startDate,
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    setScheduledMedications(prev => [...prev, newScheduledMedication]);
    
    toast({
      title: "Medicamento programado",
      description: `${medication.name} programado para entrega el día ${medication.deliveryDay} de cada mes`,
    });
  };

  const removeScheduledMedication = (id: string) => {
    setScheduledMedications(prev => prev.filter(med => med.id !== id));
  };

  const updateScheduledMedication = (id: string, updates: Partial<ScheduledMedication>) => {
    setScheduledMedications(prev => 
      prev.map(med => med.id === id ? { ...med, ...updates } : med)
    );
  };

  const clearScheduledMedications = () => {
    setScheduledMedications([]);
  };

  return (
    <ScheduleContext.Provider value={{
      scheduledMedications,
      scheduleMedication,
      removeScheduledMedication,
      updateScheduledMedication,
      clearScheduledMedications
    }}>
      {children}
    </ScheduleContext.Provider>
  );
}

export function useSchedule() {
  const context = useContext(ScheduleContext);
  if (!context) {
    throw new Error('useSchedule must be used within ScheduleProvider');
  }
  return context;
}
