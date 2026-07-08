import Link from "next/link";

type TeacherCardProps = {
  id: string;
  image: string;
  name: string;
  specialization: string;
};

export default function TeacherCard({
  id,
  image,
  name,
  specialization,
}: TeacherCardProps) {
  return (
    <Link
      href={`/teachers/${id}`}
      className="mt-6 inline-block rounded-xl bg-green-700 px-6 py-3 text-white hover:bg-green-800 transition"
    >
      پروفائل دیکھیں
    </Link>
  );
}