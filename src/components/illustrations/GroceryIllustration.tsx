export default function GroceryIllustration({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="groceryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect width="400" height="300" fill="#DBEAFE" rx="20" />
      
      {/* Shopping list/phone */}
      <g transform="translate(120, 150)">
        {/* Phone */}
        <rect x="-30" y="-50" width="60" height="100" fill="white" stroke="url(#groceryGradient)" strokeWidth="3" rx="12" />
        
        {/* Screen */}
        <rect x="-25" y="-40" width="50" height="80" fill="#F3F4F6" rx="4" />
        
        {/* Camera */}
        <circle cx="0" cy="-45" r="3" fill="url(#groceryGradient)" />
        
        {/* List items */}
        <g fill="url(#groceryGradient)" fontSize="6">
          <rect x="-20" y="-30" width="3" height="3" rx="1" />
          <text x="-15" y="-27">Rice - 5kg</text>
          
          <rect x="-20" y="-20" width="3" height="3" rx="1" />
          <text x="-15" y="-17">Dal - 2kg</text>
          
          <rect x="-20" y="-10" width="3" height="3" rx="1" />
          <text x="-15" y="-7">Onions - 1kg</text>
          
          <rect x="-20" y="0" width="3" height="3" rx="1" />
          <text x="-15" y="3">Tomatoes - 500g</text>
          
          <rect x="-20" y="10" width="3" height="3" rx="1" />
          <text x="-15" y="13">Spices</text>
        </g>
        
        {/* Camera icon */}
        <g transform="translate(15, 30)">
          <rect x="-6" y="-4" width="12" height="8" fill="url(#groceryGradient)" rx="2" />
          <circle cx="0" cy="0" r="3" fill="white" />
          <circle cx="0" cy="0" r="2" fill="url(#groceryGradient)" />
        </g>
      </g>
      
      {/* Grocery items */}
      <g transform="translate(280, 120)">
        {/* Rice bag */}
        <rect x="-15" y="-20" width="30" height="40" fill="white" stroke="url(#groceryGradient)" strokeWidth="2" rx="4" />
        <text x="0" y="-5" textAnchor="middle" fontSize="8" fill="url(#groceryGradient)" fontWeight="bold">RICE</text>
        <text x="0" y="5" textAnchor="middle" fontSize="6" fill="url(#groceryGradient)">5KG</text>
        
        {/* Dal container */}
        <g transform="translate(40, 0)">
          <rect x="-12" y="-15" width="24" height="30" fill="#BFDBFE" stroke="url(#groceryGradient)" strokeWidth="2" rx="3" />
          <text x="0" y="-2" textAnchor="middle" fontSize="7" fill="url(#groceryGradient)" fontWeight="bold">DAL</text>
        </g>
        
        {/* Vegetables */}
        <g transform="translate(-40, 20)">
          {/* Onions */}
          <circle cx="0" cy="0" r="8" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="2" />
          <circle cx="15" cy="-5" r="6" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="2" />
          
          {/* Tomatoes */}
          <circle cx="30" cy="0" r="7" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <circle cx="42" cy="-3" r="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        </g>
      </g>
      
      {/* Delivery truck */}
      <g transform="translate(300, 220)">
        {/* Truck body */}
        <rect x="-25" y="-15" width="40" height="20" fill="url(#groceryGradient)" rx="4" />
        
        {/* Truck cab */}
        <rect x="-35" y="-15" width="15" height="20" fill="url(#groceryGradient)" rx="4" />
        
        {/* Windows */}
        <rect x="-32" y="-12" width="9" height="8" fill="white" rx="2" />
        
        {/* Wheels */}
        <circle cx="-25" cy="8" r="6" fill="#374151" />
        <circle cx="5" cy="8" r="6" fill="#374151" />
        <circle cx="-25" cy="8" r="3" fill="#6B7280" />
        <circle cx="5" cy="8" r="3" fill="#6B7280" />
        
        {/* Delivery box */}
        <rect x="-15" y="-10" width="20" height="15" fill="white" stroke="url(#groceryGradient)" strokeWidth="1" rx="2" />
        <path d="M-10,-5 L0,-10 L10,-5 L0,0 Z" fill="url(#groceryGradient)" opacity="0.3" />
      </g>
      
      {/* Vendor/Shop */}
      <g transform="translate(80, 80)">
        {/* Person (vendor) */}
        <circle cx="0" cy="-8" r="6" fill="url(#groceryGradient)" />
        <rect x="-4" y="0" width="8" height="12" rx="4" fill="url(#groceryGradient)" />
        
        {/* Checkmark */}
        <g transform="translate(15, -5)">
          <circle cx="0" cy="0" r="8" fill="#16A34A" />
          <path d="M-3,0 L-1,2 L3,-2" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      
      {/* Process arrows */}
      <g stroke="url(#groceryGradient)" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)">
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="url(#groceryGradient)" />
          </marker>
        </defs>
        
        {/* Phone to vendor */}
        <path d="M150,150 Q180,130 200,120" />
        
        {/* Vendor to delivery */}
        <path d="M200,140 Q240,180 270,200" />
      </g>
      
      {/* Floating elements */}
      <g fill="url(#groceryGradient)" opacity="0.3">
        <circle cx="60" cy="40" r="3" />
        <circle cx="340" cy="60" r="4" />
        <circle cx="50" cy="260" r="3" />
        <circle cx="350" cy="250" r="4" />
      </g>
      
      {/* Cash on delivery badge */}
      <g transform="translate(320, 160)">
        <rect x="-20" y="-8" width="40" height="16" fill="white" stroke="url(#groceryGradient)" strokeWidth="2" rx="8" />
        <text x="0" y="-1" textAnchor="middle" fontSize="8" fill="url(#groceryGradient)" fontWeight="bold">COD</text>
        <text x="0" y="6" textAnchor="middle" fontSize="6" fill="url(#groceryGradient)">Available</text>
      </g>
    </svg>
  );
}