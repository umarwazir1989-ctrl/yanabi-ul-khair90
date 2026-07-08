import Image from "next/image";
import Link from "next/link";

type TeacherCardProps = {
  id: string;
  image: string;
  name: string;
  subject: string;
};

export default function TeacherCard({
  id,
  image,
  name,
  subject,
}: TeacherCardProps) {
  return (
    <Link href={`/teachers/${id}`} className="block">
      <div className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">

        {/* Teacher Image */}

        <div className="relative overflow-hidden bg-gradient-to-b from-emerald-100 to-white py-8">

          <Image
            src={image}
            alt={name}
            width={170}
            height={170}
            className="mx-auto rounded-full border-4 border-white object-cover shadow-lg transition duration-500 group-hover:scale-105"
          />

          {/* Badge */}

          <div className="absolute left-4 top-4 rounded-full bg-amber-400 px-4 py-1 text-xs font-bold text-emerald-900 shadow-md">
            مستند استاد
          </div>

        </div>

        {/* Content */}

        <div className="p-6 text-center">

          <h3 className="text-2xl font-bold text-emerald-800">
            {name}
          </h3>

          <p className="mt-3 text-gray-600">
            {subject}
          </p>

          <div className="mt-5 inline-block rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
            اسلامی علوم
          </div>

          <div className="mt-8">

            <span className="block rounded-xl bg-gradient-to-r from-emerald-700 to-emerald-600 py-3 text-lg font-bold text-white transition duration-300 group-hover:from-amber-500 group-hover:to-amber-400 group-hover:text-emerald-900">
              پروفائل دیکھیں →
            </span>

          </div>

        </div>

      </div>
    </Link>
  );
}