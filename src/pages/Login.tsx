import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isRegisterMode) {
      const success = await register(email, password, name);
      if (success) {
        toast({
          title: "¡Registro exitoso!",
          description: "Bienvenido a SaludSync",
        });
        navigate('/home');
      } else {
        toast({
          title: "Error",
          description: "Este correo ya está registrado",
          variant: "destructive",
        });
      }
    } else {
      const success = await login(email, password);
      if (success) {
        toast({
          title: "¡Bienvenido de nuevo!",
        });
        navigate('/home');
      } else {
        toast({
          title: "Error",
          description: "Correo o contraseña incorrectos",
          variant: "destructive",
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-primary rounded-full mb-4">
            <svg viewBox="0 0 100 100" className="w-16 h-16">
              <path
                d="M50 30 Q40 15, 25 20 Q10 25, 15 40 Q20 55, 50 70 Q80 55, 85 40 Q90 25, 75 20 Q60 15, 50 30"
                fill="none"
                stroke="white"
                strokeWidth="3"
              />
              <circle cx="35" cy="45" r="6" fill="#10b981" />
              <circle cx="65" cy="45" r="6" fill="#3b82f6" />
              <path
                d="M20 75 Q30 85, 50 80 Q70 85, 80 75"
                fill="none"
                stroke="white"
                strokeWidth="2"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">SaludSync</h1>
          <p className="text-muted-foreground">Tu farmacia de confianza</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 rounded-2xl shadow-lg">
          {isRegisterMode && (
            <div className="space-y-2">
              <Label htmlFor="name" className="text-base">Nombre completo</Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="h-12 text-base"
                placeholder="Tu nombre"
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="text-base">Correo</Label>
            <div className="relative">
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 text-base pr-10"
                placeholder="correo@ejemplo.com"
              />
              <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-base">Contraseña</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 text-base pr-10"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {!isRegisterMode && (
            <div className="text-right">
              <button
                type="button"
                className="text-sm text-primary hover:underline"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>
          )}

          <Button type="submit" className="w-full h-12 text-base" size="lg">
            {isRegisterMode ? 'Registrarse' : 'Iniciar sesión'}
          </Button>

          <div className="text-center">
            <button
              type="button"
              onClick={() => setIsRegisterMode(!isRegisterMode)}
              className="text-sm text-muted-foreground"
            >
              {isRegisterMode ? (
                <>¿Ya tienes cuenta? <span className="text-primary font-medium">Inicia sesión</span></>
              ) : (
                <>¿No tienes cuenta? <span className="text-primary font-medium">Regístrate</span></>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
