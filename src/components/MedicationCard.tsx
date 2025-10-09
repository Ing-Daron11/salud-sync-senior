import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Medication } from '@/data/medications';
import { useCart } from '@/contexts/CartContext';

interface MedicationCardProps {
  medication: Medication;
}

export function MedicationCard({ medication }: MedicationCardProps) {
  const { addToCart } = useCart();
  
  const handleAddToCart = () => {
    addToCart({
      id: medication.id,
      name: medication.name,
      price: medication.price
    });
  };
  
  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={medication.image}
          alt={medication.name}
          className="w-full h-full object-cover"
        />
      </div>
      <CardContent className="pt-4 flex-1">
        <h3 className="font-semibold text-lg mb-2">{medication.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {medication.description}
        </p>
        <p className="text-xl font-bold text-primary">
          ${medication.price.toLocaleString()}
        </p>
        {!medication.inStock && (
          <p className="text-sm text-destructive mt-1">Agotado</p>
        )}
      </CardContent>
      <CardFooter className="pt-0">
        <Button
          onClick={handleAddToCart}
          disabled={!medication.inStock}
          className="w-full"
          size="lg"
        >
          <ShoppingCart className="mr-2 h-5 w-5" />
          Agregar
        </Button>
      </CardFooter>
    </Card>
  );
}
