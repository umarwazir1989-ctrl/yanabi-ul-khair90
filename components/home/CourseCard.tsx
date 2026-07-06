type CourseCardProps = {
  icon: string;
  title: string;
  description: string;
};

export default function CourseCard({
  icon,
  title,
  description,
}: CourseCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition">
      <div className="text-5xl mb-4">
        {icon}
      </div>

      <h3 className="text-2xl font-bold text-green-700 mb-3">
        {title}
      </h3>

      <p className="text-gray-600">
        {description}
      </p>
    </div>
  );
}