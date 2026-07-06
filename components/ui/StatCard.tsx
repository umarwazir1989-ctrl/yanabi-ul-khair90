type StatCardProps = {
  number: string;
  title: string;
};

export default function StatCard({
  number,
  title,
}: StatCardProps) {
  return (
    <div className="text-center bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition">

      <h3 className="text-5xl font-bold text-green-700">
        {number}
      </h3>

      <p className="mt-3 text-gray-600 text-lg">
        {title}
      </p>

    </div>
  );
}