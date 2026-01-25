export default function ServicesIllustration({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="servicesGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect width="400" height="300" fill="#DBEAFE" rx="20" />
      
      {/* House outline */}
      <g transform="translate(200, 150)">
        {/* House base */}
        <rect x="-60" y="-20" width="120" height="80" fill="white" stroke="url(#servicesGradient)" strokeWidth="3" rx="8" />
        
        {/* Roof */}
        <path d="M-70,-20 L0,-60 L70,-20 Z" fill="url(#servicesGradient)" />
        
        {/* Door */}
        <rect x="-15" y="20" width="30" height="40" fill="url(#servicesGradient)" opacity="0.8" rx="4" />
        <circle cx="8" cy="40" r="2" fill="white" />
        
        {/* Windows */}
        <rect x="-45" y="-5" width="20" height="20" fill="white" stroke="url(#servicesGradient)" strokeWidth="2" rx="2" />
        <rect x="25" y="-5" width="20" height="20" fill="white" stroke="url(#servicesGradient)" strokeWidth="2" rx="2" />
        
        {/* Window crosses */}
        <line x1="-35" y1="-5" x2="-35" y2="15" stroke="url(#servicesGradient)" strokeWidth="1" />
        <line x1="-45" y1="5" x2="-25" y2="5" stroke="url(#servicesGradient)" strokeWidth="1" />
        <line x1="35" y1="-5" x2="35" y2="15" stroke="url(#servicesGradient)" strokeWidth="1" />
        <line x1="25" y1="5" x2="45" y2="5" stroke="url(#servicesGradient)" strokeWidth="1" />
      </g>
      
      {/* Service tools around the house */}
      {/* Wrench */}
      <g transform="translate(120, 100) rotate(45)">
        <rect x="-2" y="-15" width="4" height="30" fill="url(#servicesGradient)" rx="2" />
        <circle cx="0" cy="-18" r="6" fill="none" stroke="url(#servicesGradient)" strokeWidth="3" />
      </g>
      
      {/* Screwdriver */}
      <g transform="translate(300, 120) rotate(-30)">
        <rect x="-1" y="-20" width="2" height="25" fill="url(#servicesGradient)" />
        <rect x="-3" y="5" width="6" height="8" fill="url(#servicesGradient)" rx="3" />
      </g>
      
      {/* Hammer */}
      <g transform="translate(100, 200) rotate(30)">
        <rect x="-1" y="-15" width="2" height="20" fill="url(#servicesGradient)" />
        <rect x="-8" y="-20" width="16" height="6" fill="url(#servicesGradient)" rx="3" />
      </g>
      
      {/* Electrical bolt */}
      <g transform="translate(320, 200)">
        <path d="M0,-10 L-5,0 L5,0 L0,10 Z" fill="#60A5FA" />
        <path d="M-2,-8 L2,-2 L-2,2 L2,8" stroke="white" strokeWidth="1" fill="none" />
      </g>
      
      {/* Service icons in circles */}
      <circle cx="80" cy="80" r="15" fill="white" stroke="url(#servicesGradient)" strokeWidth="2" />
      <path d="M75,75 L85,75 M75,80 L85,80 M75,85 L85,85" stroke="url(#servicesGradient)" strokeWidth="2" />
      
      <circle cx="320" cy="80" r="15" fill="white" stroke="url(#servicesGradient)" strokeWidth="2" />
      <circle cx="320" cy="80" r="6" fill="none" stroke="url(#servicesGradient)" strokeWidth="2" />
      <path d="M320,74 L320,86 M314,80 L326,80" stroke="url(#servicesGradient)" strokeWidth="2" />
      
      {/* Floating service badges */}
      <g transform="translate(60, 160)">
        <rect x="0" y="0" width="40" height="20" fill="white" stroke="url(#servicesGradient)" strokeWidth="1" rx="10" />
        <text x="20" y="13" textAnchor="middle" fontSize="8" fill="url(#servicesGradient)" fontWeight="bold">24/7</text>
      </g>
      
      <g transform="translate(300, 240)">
        <rect x="0" y="0" width="50" height="20" fill="white" stroke="url(#servicesGradient)" strokeWidth="1" rx="10" />
        <text x="25" y="13" textAnchor="middle" fontSize="8" fill="url(#servicesGradient)" fontWeight="bold">Trusted</text>
      </g>
    </svg>
  );
}