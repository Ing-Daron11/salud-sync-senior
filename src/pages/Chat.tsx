import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { medications } from '@/data/medications';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const botResponses: Record<string, string> = {
  'amoxicilina': 'Sí, claro tenemos de varios laboratorios disponibles. Da click a continuación para ver las opciones:',
  'ibuprofeno': 'Tenemos Ibuprofeno disponible. Es un antiinflamatorio excelente.',
  'paracetamol': 'Sí, tenemos Paracetamol en stock. Es efectivo para fiebre y dolor.',
  'precio': 'Los precios varían según el medicamento. ¿Qué medicamento te interesa?',
  'entrega': 'Realizamos entregas a domicilio. El tiempo depende de tu ubicación.',
  'horario': 'Estamos disponibles de lunes a sábado de 8:00 AM a 8:00 PM.',
  'default': 'Gracias por contactarnos. ¿En qué puedo ayudarte? Puedes preguntarme sobre medicamentos disponibles, precios, o hacer pedidos.'
};

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hola, ¿en qué puedo ayudarte hoy?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    for (const [key, response] of Object.entries(botResponses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }
    
    return botResponses.default;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(input),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      
      if (input.toLowerCase().includes('amoxicilina')) {
        setTimeout(() => {
          const med = medications.find(m => m.name.toLowerCase() === 'amoxicilina');
          if (med) {
            const actionMessage: Message = {
              id: (Date.now() + 2).toString(),
              text: `${med.name} - $${med.price.toLocaleString()}`,
              sender: 'bot',
              timestamp: new Date()
            };
            setMessages(prev => [...prev, actionMessage]);
          }
        }, 500);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-md mx-auto flex items-center gap-4 p-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft size={24} />
          </Button>
          <h1 className="text-xl font-bold">ChatBot</h1>
        </div>
      </header>

      <main className="flex-1 max-w-md mx-auto w-full px-4 py-6 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.sender === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground'
                }`}
              >
                <p className="text-base">{message.text}</p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="bg-card border-t border-border sticky bottom-0">
        <div className="max-w-md mx-auto p-4">
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Escribe un mensaje"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 h-12 text-base"
            />
            <Button onClick={handleSend} size="icon" className="h-12 w-12">
              <Send size={20} />
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
