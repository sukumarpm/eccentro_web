export default function FoodIllustration({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="foodGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id="plateGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F3F4F6" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect width="400" height="300" fill="#DBEAFE" rx="20" />
      
      {/* Main plate */}
      <ellipse cx="200" cy="180" rx="80" ry="60" fill="url(#plateGradient)" stroke="url(#foodGradient)" strokeWidth="3" />
      
      {/* Food items on plate */}
      {/* Rice/Dal */}
      <ellipse cx="170" cy="160" rx="25" ry="20" fill="#DBEAFE" />
      <ellipse cx="230" cy="160" rx="25" ry="20" fill="#BFDBFE" />
      
      {/* Curry */}
      <ellipse cx="200" cy="190" rx="30" ry="25" fill="url(#foodGradient)" opacity="0.8" />
      
      {/* Roti/Bread */}
      <ellipse cx="160" cy="200" rx="20" ry="15" fill="#60A5FA" opacity="0.7" />
      
      {/* Spices/garnish */}
      <circle cx="185" cy="145" r="2" fill="#DC2626" />
      <circle cx="215" cy="145" r="2" fill="#16A34A" />
      <circle cx="200" cy="140" r="1.5" fill="#CA8A04" />
      
      {/* Steam lines */}
      <path d="M180,120 Q185,110 180,100" stroke="url(#foodGradient)" strokeWidth="2" fill="none" opacity="0.6" />
      <path d="M200,115 Q205,105 200,95" stroke="url(#foodGradient)" strokeWidth="2" fill="none" opacity="0.6" />
      <path d="M220,120 Q225,110 220,100" stroke="url(#foodGradient)" strokeWidth="2" fill="none" opacity="0.6" />
      
      {/* Utensils */}
      <g transform="translate(280, 160)">
        {/* Spoon */}
        <ellipse cx="0" cy="0" rx="8" ry="12" fill="url(#plateGradient)" stroke="url(#foodGradient)" strokeWidth="2" />
        <rect x="-1" y="12" width="2" height="30" fill="url(#foodGradient)" />
      </g>
      
      <g transform="translate(320, 160)">
        {/* Fork */}
        <rect x="-1" y="0" width="2" height="42" fill="url(#foodGradient)" />
        <rect x="-6" y="0" width="2" height="15" fill="url(#foodGradient)" />
        <rect x="-2" y="0" width="2" height="15" fill="url(#foodGradient)" />
        <rect x="2" y="0" width="2" height="15" fill="url(#foodGradient)" />
        <rect x="6" y="0" width="2" height="15" fill="url(#foodGradient)" />
      </g>
      
      {/* Decorative elements */}
      <circle cx="100" cy="80" r="6" fill="url(#foodGradient)" opacity="0.3" />
      <circle cx="320" cy="60" r="4" fill="url(#foodGradient)" opacity="0.4" />
      <circle cx="80" cy="220" r="5" fill="url(#foodGradient)" opacity="0.3" />
    </svg>
  );
}