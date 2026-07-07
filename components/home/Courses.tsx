import Link from "next/link";

type CourseCardProps = {
  slug: string;
  icon: string;
  title: string;
  shortDescription: string;
  image: string;
  level: string;     // یہ بھی شامل کر دیا
  duration: string;  // یہ بھی شامل کر دیا
};

export default function CourseCard({
  slug,
  icon,
  title,
  shortDescription,
  image,
  level,
  duration,
}: CourseCardProps) {
  return (
    <Link href={`/courses/${slug}`}>
      <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer flex flex-col justify-between h-full">

        <div>
          <div className="text-5xl mb-4">
            {icon}
          </div>

          <h3 className="text-2xl font-bold text-green-700 mb-3">
            {title}
          </h3>

          <p className="text-gray-600 mb-6">
            {shortDescription}
          </p>
        </div>

        {/* لیول اور ڈیوریشن (دورانیہ) کو خوبصورتی سے کارڈ کے نیچے دکھانے کے لیے */}
        <div className="flex justify-between items-center text-sm font-medium text-gray-500 border-t pt-4 mt-auto">
          <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full">{level}</span>
          <span>⏱️ {duration}</span>
        </div>

      </div>
    </Link>
  );
}