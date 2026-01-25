export default function BusinessIllustration({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="businessGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect width="400" height="300" fill="#DBEAFE" rx="20" />
      
      {/* Shop/Business building */}
      <g transform="translate(200, 180)">
        {/* Building base */}
        <rect x="-80" y="-60" width="160" height="100" fill="white" stroke="url(#businessGradient)" strokeWidth="3" rx="8" />
        
        {/* Awning */}
        <path d="M-85,-60 Q-85,-75 -70,-75 L70,-75 Q85,-75 85,-60" fill="url(#businessGradient)" />
        
        {/* Shop window */}
        <rect x="-60" y="-40" width="50" height="40" fill="white" stroke="url(#businessGradient)" strokeWidth="2" rx="4" />
        
        {/* Door */}
        <rect x="20" y="-20" width="30" height="60" fill="url(#businessGradient)" opacity="0.8" rx="4" />
        <circle cx="42" cy="10" r="2" fill="white" />
        
        {/* Window display items */}
        <circle cx="-45" cy="-25" r="8" fill="#BFDBFE" />
        <rect x="-40" y="-15" width="10" height="8" fill="#60A5FA" rx="2" />
        <circle cx="-25" cy="-30" r="6" fill="url(#businessGradient)" opacity="0.6" />
        
        {/* Sign */}
        <rect x="-40" y="-90" width="80" height="20" fill="white" stroke="url(#businessGradient)" strokeWidth="2" rx="4" />
        <text x="0" y="-77" textAnchor="middle" fontSize="12" fill="url(#businessGradient)" fontWeight="bold">BUSINESS</text>
      </g>
      
      {/* Money/Growth elements */}
      <g transform="translate(100, 100)">
        {/* Coins */}
        <circle cx="0" cy="0" r="12" fill="#60A5FA" stroke="url(#businessGradient)" strokeWidth="2" />
        <text x="0" y="4" textAnchor="middle" fontSize="12" fill="white" fontWeight="bold">₹</text>
        
        <circle cx="20" cy="-5" r="10" fill="#60A5FA" stroke="url(#businessGradient)" strokeWidth="2" />
        <text x="20" y="-1" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">₹</text>
        
        <circle cx="35" cy="-10" r="8" fill="#60A5FA" stroke="url(#businessGradient)" strokeWidth="2" />
        <text x="35" y="-6" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">₹</text>
      </g>
      
      {/* Growth chart */}
      <g transform="translate(320, 120)">
        <rect x="0" y="40" width="8" height="20" fill="url(#businessGradient)" opacity="0.6" />
        <rect x="12" y="30" width="8" height="30" fill="url(#businessGradient)" opacity="0.7" />
        <rect x="24" y="20" width="8" height="40" fill="url(#businessGradient)" opacity="0.8" />
        <rect x="36" y="10" width="8" height="50" fill="url(#businessGradient)" />
        
        {/* Arrow up */}
        <path d="M48,5 L53,15 L43,15 Z" fill="#16A34A" />
      </g>
      
      {/* Customer/People */}
      <g transform="translate(80, 220)">
        {/* Person 1 */}
        <circle cx="0" cy="-8" r="6" fill="url(#businessGradient)" />
        <rect x="-4" y="0" width="8" height="12" rx="4" fill="url(#businessGradient)" />
        
        {/* Person 2 */}
        <circle cx="20" cy="-8" r="6" fill="url(#businessGradient)" opacity="0.8" />
        <rect x="16" y="0" width="8" height="12" rx="4" fill="url(#businessGradient)" opacity="0.8" />
        
        {/* Shopping bags */}
        <rect x="8" y="2" width="4" height="6" fill="#60A5FA" rx="1" />
        <rect x="28" y="2" width="4" height="6" fill="#60A5FA" rx="1" />
      </g>
      
      {/* Success indicators */}
      <g transform="translate(320, 60)">
        <circle cx="0" cy="0" r="15" fill="#16A34A" />
        <path d="M-6,0 L-2,4 L6,-4" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      
      {/* Rating stars */}
      <g transform="translate(60, 60)">
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M${i * 12},0 L${i * 12 + 3},-8 L${i * 12 + 6},0 L${i * 12 + 9},-3 L${i * 12 + 12},0 L${i * 12 + 9},3 L${i * 12 + 6},8 L${i * 12 + 3},3 Z`}
            fill="#60A5FA"
          />
        ))}
      </g>
    </svg>
  );
}