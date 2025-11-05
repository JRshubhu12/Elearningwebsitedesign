import { Clock, BarChart } from "lucide-react";

interface CourseCardProps {
  title: string;
  description: string;
  image: string;
  duration: string;
  level: string;
  originalPrice: string;
  discountedPrice: string;
}

export function CourseCard({
  title,
  description,
  image,
  duration,
  level,
  originalPrice,
  discountedPrice,
}: CourseCardProps) {
  return (
    <div className="group h-full">
      {/* Card */}
      <div className="h-full bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300">
        {/* Course Image */}
        <div className="relative h-48 overflow-hidden bg-gray-100">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 right-4">
            <div className="px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs rounded-full shadow-md">
              Popular
            </div>
          </div>
        </div>

        {/* Course Content */}
        <div className="p-6">
          <h3 className="text-gray-900 mb-3 line-clamp-2 min-h-[3.5rem]">
            {title}
          </h3>
          <p className="text-gray-600 text-sm mb-6 leading-relaxed line-clamp-2">{description}</p>

          {/* Course Info */}
          <div className="flex items-center gap-6 mb-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-blue-600" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <BarChart size={16} className="text-purple-600" />
              <span>{level}</span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <span className="text-gray-400 line-through text-sm">
                {originalPrice}
              </span>
              <span className="text-gray-900">
                {discountedPrice}
              </span>
            </div>
            <button className="text-sm text-blue-600 hover:text-purple-600 transition-colors">
              Enroll →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
