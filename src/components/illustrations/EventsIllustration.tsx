export default function EventsIllustration({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="eventsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id="celebrationGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect width="400" height="300" fill="#DBEAFE" rx="20" />
      
      {/* Calendar */}
      <g transform="translate(200, 120)">
        {/* Calendar base */}
        <rect x="-50" y="-40" width="100" height="80" fill="white" stroke="url(#eventsGradient)" strokeWidth="3" rx="8" />
        
        {/* Calendar header */}
        <rect x="-50" y="-40" width="100" height="20" fill="url(#eventsGradient)" rx="8" />
        <rect x="-50" y="-28" width="100" height="8" fill="url(#eventsGradient)" />
        
        {/* Calendar rings */}
        <circle cx="-30" cy="-50" r="4" fill="none" stroke="url(#eventsGradient)" strokeWidth="2" />
        <circle cx="0" cy="-50" r="4" fill="none" stroke="url(#eventsGradient)" strokeWidth="2" />
        <circle cx="30" cy="-50" r="4" fill="none" stroke="url(#eventsGradient)" strokeWidth="2" />
        
        {/* Calendar grid */}
        <g stroke="url(#eventsGradient)" strokeWidth="1" opacity="0.3">
          <line x1="-35" y1="-20" x2="-35" y2="30" />
          <line x1="-15" y1="-20" x2="-15" y2="30" />
          <line x1="5" y1="-20" x2="5" y2="30" />
          <line x1="25" y1="-20" x2="25" y2="30" />
          <line x1="-45" y1="-5" x2="45" y2="-5" />
          <line x1="-45" y1="10" x2="45" y2="10" />
          <line x1="-45" y1="25" x2="45" y2="25" />
        </g>
        
        {/* Special date highlight */}
        <circle cx="15" cy="2.5" r="8" fill="url(#celebrationGradient)" opacity="0.8" />
        <text x="15" y="6" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">15</text>
      </g>
      
      {/* Diwali lamps */}
      <g transform="translate(100, 200)">
        {/* Diya 1 */}
        <ellipse cx="0" cy="5" rx="12" ry="6" fill="url(#eventsGradient)" />
        <ellipse cx="0" cy="3" rx="10" ry="4" fill="#60A5FA" />
        <ellipse cx="0" cy="1" rx="8" ry="3" fill="#BFDBFE" />
        {/* Flame */}
        <ellipse cx="0" cy="-5" rx="3" ry="8" fill="url(#celebrationGradient)" />
        
        {/* Diya 2 */}
        <ellipse cx="30" cy="5" rx="12" ry="6" fill="url(#eventsGradient)" />
        <ellipse cx="30" cy="3" rx="10" ry="4" fill="#60A5FA" />
        <ellipse cx="30" cy="1" rx="8" ry="3" fill="#BFDBFE" />
        {/* Flame */}
        <ellipse cx="30" cy="-5" rx="3" ry="8" fill="url(#celebrationGradient)" />
      </g>
      
      {/* Celebration elements */}
      <g transform="translate(300, 80)">
        {/* Fireworks */}
        <g stroke="url(#celebrationGradient)" strokeWidth="2" fill="none">
          <path d="M0,0 L-8,-8 M0,0 L8,-8 M0,0 L-8,8 M0,0 L8,8 M0,0 L0,-10 M0,0 L0,10 M0,0 L-10,0 M0,0 L10,0" />
        </g>
        <circle cx="0" cy="0" r="3" fill="url(#celebrationGradient)" />
      </g>
      
      {/* People celebrating */}
      <g transform="translate(80, 100)">
        {/* Person 1 */}
        <circle cx="0" cy="-8" r="6" fill="url(#eventsGradient)" />
        <rect x="-4" y="0" width="8" height="12" rx="4" fill="url(#eventsGradient)" />
        {/* Arms up */}
        <rect x="-8" y="-2" width="4" height="8" rx="2" fill="url(#eventsGradient)" transform="rotate(-30)" />
        <rect x="4" y="-2" width="4" height="8" rx="2" fill="url(#eventsGradient)" transform="rotate(30)" />
        
        {/* Person 2 */}
        <circle cx="20" cy="-8" r="6" fill="url(#eventsGradient)" opacity="0.8" />
        <rect x="16" y="0" width="8" height="12" rx="4" fill="url(#eventsGradient)" opacity="0.8" />
        {/* Arms up */}
        <rect x="12" y="-2" width="4" height="8" rx="2" fill="url(#eventsGradient)" opacity="0.8" transform="rotate(-30)" />
        <rect x="24" y="-2" width="4" height="8" rx="2" fill="url(#eventsGradient)" opacity="0.8" transform="rotate(30)" />
      </g>
      
      {/* Festival decorations */}
      <g transform="translate(320, 180)">
        {/* Rangoli pattern */}
        <circle cx="0" cy="0" r="15" fill="none" stroke="url(#celebrationGradient)" strokeWidth="2" />
        <circle cx="0" cy="0" r="10" fill="none" stroke="url(#celebrationGradient)" strokeWidth="2" />
        <circle cx="0" cy="0" r="5" fill="url(#celebrationGradient)" />
        
        {/* Petals */}
        <ellipse cx="0" cy="-12" rx="3" ry="6" fill="url(#celebrationGradient)" opacity="0.7" />
        <ellipse cx="12" cy="0" rx="6" ry="3" fill="url(#celebrationGradient)" opacity="0.7" />
        <ellipse cx="0" cy="12" rx="3" ry="6" fill="url(#celebrationGradient)" opacity="0.7" />
        <ellipse cx="-12" cy="0" rx="6" ry="3" fill="url(#celebrationGradient)" opacity="0.7" />
      </g>
      
      {/* Music notes */}
      <g transform="translate(60, 60)" fill="url(#eventsGradient)">
        <circle cx="0" cy="8" r="3" />
        <rect x="3" y="-5" width="1" height="13" />
        <path d="M4,-5 Q8,-8 12,-5 Q8,-2 4,-5" />
        
        <circle cx="15" cy="12" r="2.5" />
        <rect x="17.5" y="0" width="1" height="12" />
      </g>
      
      {/* Confetti */}
      <rect x="150" y="50" width="4" height="4" fill="#DC2626" transform="rotate(45)" />
      <rect x="250" y="70" width="3" height="3" fill="#F59E0B" transform="rotate(30)" />
      <rect x="120" y="250" width="4" height="4" fill="#7C3AED" transform="rotate(60)" />
      <rect x="350" y="120" width="3" height="3" fill="#16A34A" transform="rotate(15)" />
    </svg>
  );
}