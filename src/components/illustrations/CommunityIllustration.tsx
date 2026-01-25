export default function CommunityIllustration({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="communityGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id="backgroundGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DBEAFE" />
          <stop offset="100%" stopColor="#BFDBFE" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect width="400" height="300" fill="url(#backgroundGradient)" rx="20" />
      
      {/* People in circle */}
      <g transform="translate(200, 150)">
        {/* Center circle */}
        <circle cx="0" cy="0" r="40" fill="url(#communityGradient)" opacity="0.2" />
        
        {/* People around circle */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i * 60) * (Math.PI / 180);
          const x = Math.cos(angle) * 60;
          const y = Math.sin(angle) * 60;
          
          return (
            <g key={i} transform={`translate(${x}, ${y})`}>
              {/* Person */}
              <circle cx="0" cy="-8" r="8" fill="url(#communityGradient)" />
              <rect x="-6" y="0" width="12" height="16" rx="6" fill="url(#communityGradient)" />
              
              {/* Connection line to center */}
              <line x1="0" y1="8" x2={-x * 0.3} y2={-y * 0.3} stroke="url(#communityGradient)" strokeWidth="2" opacity="0.5" />
            </g>
          );
        })}
        
        {/* Center icon */}
        <circle cx="0" cy="0" r="12" fill="url(#communityGradient)" />
        <path d="M-6,-3 L6,-3 M-6,0 L6,0 M-6,3 L6,3" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </g>
      
      {/* Floating elements */}
      <circle cx="80" cy="60" r="4" fill="url(#communityGradient)" opacity="0.6" />
      <circle cx="320" cy="80" r="3" fill="url(#communityGradient)" opacity="0.4" />
      <circle cx="60" cy="240" r="5" fill="url(#communityGradient)" opacity="0.5" />
      <circle cx="340" cy="220" r="4" fill="url(#communityGradient)" opacity="0.6" />
    </svg>
  );
}