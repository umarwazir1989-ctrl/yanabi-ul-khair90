import Link from "next/link";

type CourseCardProps = {
  slug: string;
  icon: string;
  title: string;
  description: string;
  image: string; // یہاں امیج کی ٹائپ شامل کر دی گئی ہے
};

export default function CourseCard({
  slug,
  icon,
  title,
  description,
  image, // یہاں پروپس کے اندر امیج کو وصول کر لیا گیا ہے
}: CourseCardProps) {
  return (
    <Link href={`/courses/${slug}`}>
      <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer">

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
    </Link>
  );
}