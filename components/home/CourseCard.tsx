import Image from "next/image";
import Link from "next/link";

interface CourseCardProps {
  slug: string;
  icon: string;
  image: string;
  title: string;
  shortDescription: string;
  level: string;
  duration: string;
}

export default function CourseCard({
  slug,
  icon,
  image,
  title,
  shortDescription,
  level,
  duration,
}: CourseCardProps) {
  return (
    <Link href={`/courses/${slug}`} className="block h-full">
      <div className="h-full overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        {/* Course Image */}

        <div className="relative h-52 w-full">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
        </div>

        {/* Card Content */}

        <div className="flex h-[260px] flex-col p-6">

          <div className="mb-4 text-center text-5xl">
            {icon}
          </div>

          <h3 className="text-center text-2xl font-bold text-green-700">
            {title}
          </h3>

          <p className="mt-3 flex-grow text-center text-gray-600">
            {shortDescription}
          </p>

          <div className="mt-6 flex items-center justify-between border-t pt-4">

            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
              {level}
            </span>

            <span className="text-sm font-medium text-gray-600">
              ⏱ {duration}
            </span>

          </div>

        </div>

      </div>
    </Link>
  );
}