import Image from "next/image";

type TeacherCardProps = {
  image: string;
  name: string;
  subject: string;
};

export default function TeacherCard({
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

    </div>
  );
}