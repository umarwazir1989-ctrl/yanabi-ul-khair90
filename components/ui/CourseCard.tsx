import Image from "next/image";
import Link from "next/link";

type CourseCardProps = {
  slug: string;
  image: string;
  icon: string;
  title: string;
  shortDescription: string;
  level: string;
  duration: string;
};

export default function CourseCard({
  slug,
  image,
  icon,
  title,
  shortDescription,
  level,
  duration,
}: CourseCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-2 hover:shadow-xl">

      <Image
        src={image}
        alt={title}
        width={500}
        height={300}
        className="h-52 w-full object-cover"
      />

      <div className="p-6">

        <div className="text-4xl">
          {icon}
        </div>

        <h3 className="mt-4 text-2xl font-bold text-green-700">
          {title}
        </h3>

        <p className="mt-3 text-gray-600">
          {shortDescription}
        </p>

        <div className="mt-5 flex justify-between text-sm text-gray-500">
          <span>{level}</span>
          <span>{duration}</span>
        </div>

        <Link
          href={`/courses/${slug}`}
          className="mt-6 inline-block rounded-xl bg-green-700 px-6 py-3 text-white transition hover:bg-green-800"
        >
          مزید تفصیل
        </Link>

      </div>

    </div>
  );
}