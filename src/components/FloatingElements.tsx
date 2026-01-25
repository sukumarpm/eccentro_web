import { useEffect, useState } from 'react';
import { Globe2, Users, Heart, Sparkles, Star, Zap } from 'lucide-react';

interface FloatingElement {
  id: number;
  icon: React.ComponentType<{ className?: string }>;
  x: number;
  y: number;
  delay: number;
  duration: number;
  color: string;
}

export default function FloatingElements() {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    const icons = [Globe2, Users, Heart, Sparkles, Star, Zap];
    const colors = [
      'text-blue-500',
      'text-indigo-500', 
      'text-cyan-500',
      'text-sky-500',
      'text-blue-400',
      'text-indigo-400'
    ];

    const newElements: FloatingElement[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      icon: icons[i % icons.length],
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      color: colors[i % colors.length]
    }));

    setElements(newElements);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {elements.map((element) => {
        const Icon = element.icon;
        return (
          <div
            key={element.id}
            className="absolute opacity-20 hover:opacity-40 transition-opacity duration-300"
            style={{
              left: `${element.x}%`,
              top: `${element.y}%`,
              animationDelay: `${element.delay}s`,
              animationDuration: `${element.duration}s`,
            }}
          >
            <div className="animate-float-gentle">
              <div className="relative">
                <Icon className={`w-6 h-6 ${element.color}`} />
                <div className="absolute inset-0 animate-ping opacity-30">
                  <Icon className={`w-6 h-6 ${element.color}`} />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}