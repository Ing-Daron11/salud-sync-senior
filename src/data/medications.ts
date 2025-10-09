export interface Medication {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  inStock: boolean;
  category: string;
}

export const medications: Medication[] = [
  {
    id: '1',
    name: 'Paracetamol',
    description: 'Analgésico y antipirético para fiebre y dolor leve a moderado.',
    price: 30000,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop',
    inStock: true,
    category: 'Analgésicos'
  },
  {
    id: '2',
    name: 'Ibuprofeno',
    description: 'Antiinflamatorio no esteroideo para dolor, inflamación y fiebre.',
    price: 32000,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=300&fit=crop',
    inStock: true,
    category: 'Antiinflamatorios'
  },
  {
    id: '3',
    name: 'Aspirina',
    description: 'Analgésico, antipirético y antiinflamatorio. También usado como antiagregante plaquetario.',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop',
    inStock: true,
    category: 'Analgésicos'
  },
  {
    id: '4',
    name: 'Ketofén',
    description: 'Antiinflamatorio no esteroideo utilizado para tratar dolor o inflamación.',
    price: 38000,
    image: 'https://images.unsplash.com/photo-1550572017-4a1f2d8e8d45?w=400&h=300&fit=crop',
    inStock: true,
    category: 'Antiinflamatorios'
  },
  {
    id: '5',
    name: 'Omeprazol',
    description: 'Inhibidor de la bomba de protones para reducir la acidez estomacal.',
    price: 42000,
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop',
    inStock: true,
    category: 'Gastroenterología'
  },
  {
    id: '6',
    name: 'Loratadina',
    description: 'Antihistamínico para alergias y síntomas de rinitis.',
    price: 28000,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=300&fit=crop',
    inStock: false,
    category: 'Alergias'
  },
  {
    id: '7',
    name: 'Amoxicilina',
    description: 'Antibiótico de amplio espectro para infecciones bacterianas.',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop',
    inStock: true,
    category: 'Antibióticos'
  },
  {
    id: '8',
    name: 'Losartán',
    description: 'Antihipertensivo para el control de la presión arterial.',
    price: 52000,
    image: 'https://images.unsplash.com/photo-1550572017-4a1f2d8e8d45?w=400&h=300&fit=crop',
    inStock: true,
    category: 'Cardiovascular'
  }
];
