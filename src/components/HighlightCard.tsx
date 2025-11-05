import { LucideIcon } from "lucide-react";

interface HighlightCardProps {
  icon: LucideIcon;
  title: string;
}

export function HighlightCard({ icon: Icon, title }: HighlightCardProps) {
  return (
    <div className="group bg-white p-8 rounded-xl flex flex-col items-center text-center space-y-4 hover:shadow-xl transition-all duration-300 border border-white/50">
      {/* Icon Container */}
      <div className="w-16 h-16 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
        <Icon className="text-white" size={28} />
      </div>
      <p className="text-gray-900">
        {title}
      </p>
    </div>
  );
}
