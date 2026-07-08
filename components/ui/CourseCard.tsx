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
    <div className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">

      {/* Image */}

      <div className="relative overflow-hidden">

        <Image
          src={image}
          alt={title}
          width={600}
          height={350}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Admission Badge */}

        <div className="absolute left-4 top-4 rounded-full bg-amber-400 px-4 py-1 text-sm font-bold text-emerald-900 shadow-lg">
          داخلہ جاری ہے
        </div>

      </div>

      {/* Content */}

      <div className="p-6">

        <div className="mb-3 text-4xl">
          {icon}
        </div>

        <h3 className="text-2xl font-bold text-emerald-800">
          {title}
        </h3>

        <p className="mt-3 leading-7 text-gray-600">
          {shortDescription}
        </p>

        {/* Info */}

        <div className="mt-6 grid grid-cols-2 gap-3">

          <div className="rounded-xl bg-emerald-50 p-3 text-center">
            <p className="text-xs text-gray-500">
              سطح
            </p>

            <p className="font-bold text-emerald-700">
              {level}
            </p>
          </div>

          <div className="rounded-xl bg-amber-50 p-3 text-center">
            <p className="text-xs text-gray-500">
              دورانیہ
            </p>

            <p className="font-bold text-amber-700">
              {duration}
            </p>
          </div>

        </div>

        {/* Button */}

        <Link
          href={`/courses/${slug}`}
          className="mt-7 block rounded-xl bg-gradient-to-r from-emerald-700 to-emerald-600 py-3 text-center text-lg font-bold text-white transition duration-300 hover:from-amber-500 hover:to-amber-400 hover:text-emerald-900"
        >
          کورس کی تفصیل →
        </Link>

      </div>

    </div>
  );
}