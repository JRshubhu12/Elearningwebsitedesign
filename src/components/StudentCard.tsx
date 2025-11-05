interface StudentCardProps {
  name: string;
  branch: string;
  degree: string;
  batch: string;
  company: string;
  stipend: string;
  image: string;
}

export function StudentCard({
  name,
  branch,
  degree,
  batch,
  company,
  stipend,
  image,
}: StudentCardProps) {
  return (
    <div className="group h-full bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl border border-gray-200 hover:border-purple-300 transition-all duration-300">
      {/* Company Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 px-6 py-4">
        <p className="text-white">{company}</p>
      </div>

      {/* Student Info */}
      <div className="p-6">
        <div className="flex items-start gap-5">
          {/* Student Image */}
          <div className="flex-shrink-0">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-gray-100 shadow-md">
              <img src={image} alt={name} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <h3 className="text-gray-900 mb-3">{name}</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-600">
                <span className="text-gray-900">Branch:</span> {branch}
              </p>
              <p className="text-gray-600">
                <span className="text-gray-900">Degree:</span> {degree}
              </p>
              <p className="text-gray-600">
                <span className="text-gray-900">Batch:</span> {batch}
              </p>
              <p className="text-gray-600">
                <span className="text-gray-900">Stipend:</span>{" "}
                <span className="text-blue-600">
                  {stipend}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
