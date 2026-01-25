interface BlogCardProps {
  title: string;
  description: string;
  date: string;
  category: string;
}

export default function BlogCard({ title, description, date, category }: BlogCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer h-full flex flex-col">
      <div className="h-40 bg-gradient-to-br from-[#0063FF] to-[#0052d4] flex-shrink-0"></div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-3 flex-shrink-0">
          <span className="text-xs font-semibold text-[#0063FF] bg-blue-50 px-2 py-1 rounded-full">
            {category}
          </span>
          <span className="text-xs text-gray-500">{date}</span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2 flex-shrink-0">{title}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2 flex-grow">{description}</p>
        <button className="text-[#0063FF] font-semibold hover:underline text-sm flex-shrink-0 text-left">
          Read More →
        </button>
      </div>
    </div>
  );
}
