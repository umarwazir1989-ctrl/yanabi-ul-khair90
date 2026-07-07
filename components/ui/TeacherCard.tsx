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
    <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition">
      <div className="flex justify-center">
        <Image
          src={image}
          alt={name}
          width={140}
          height={140}
          className="rounded-full object-cover"
        />
      </div>

      <h3 className="text-2xl font-bold mt-6 text-green-800">
        {name}
      </h3>

      <p className="text-gray-600 mt-2">
        {subject}
      </p>

      <Link
        href={`/teachers/${id}`}
        className="mt-6 inline-block rounded-xl bg-green-700 px-6 py-3 text-white transition hover:bg-green-800"
      >
        پروفائل دیکھیں
      </Link>
    </div>
  );
}