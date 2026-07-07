type InfoCardProps = {
  title: string;
  value: string;
};

export default function InfoCard({
  title,
  value,
}: InfoCardProps) {
  return (
    <div className="rounded-xl bg-green-50 p-6 border border-green-100">

      <h3 className="font-bold text-green-700">
        {title}
      </h3>

      <p className="mt-2 text-gray-700 leading-7">
        {value}
      </p>

    </div>
  );
}