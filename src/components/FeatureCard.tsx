import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer h-full flex flex-col">
      <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#0063FF] transition-colors duration-300 flex-shrink-0">
        <Icon className="w-6 h-6 text-[#0063FF] group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-3 flex-shrink-0">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed flex-grow">{description}</p>
    </div>
  );
}
