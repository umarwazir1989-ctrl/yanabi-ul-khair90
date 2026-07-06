type TestimonialCardProps = {
  name: string;
  country: string;
  message: string;
};

export default function TestimonialCard({
  name,
  country,
  message,
}: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">

      <p className="text-gray-700 leading-8">
        "{message}"
      </p>

      <div className="mt-6">

        <h3 className="text-xl font-bold text-green-800">
          {name}
        </h3>

        <p className="text-gray-500">
          {country}
        </p>

      </div>

    </div>
  );
}