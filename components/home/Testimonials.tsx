import Container from "../ui/Container";
import TestimonialCard from "../ui/TestimonialCard";

const testimonials = [
  {
    name: "احمد خان",
    country: "پاکستان",
    message: "یہ ادارہ قرآن سیکھنے کے لیے بہترین ہے۔",
  },
  {
    name: "عبدالرحمن",
    country: "سعودی عرب",
    message: "اساتذہ بہت محنت سے پڑھاتے ہیں۔",
  },
  {
    name: "فاطمہ",
    country: "برطانیہ",
    message: "آن لائن کلاسز بہت آسان اور معیاری ہیں۔",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-100">

      <Container>

        <h2 className="text-4xl font-bold text-center text-green-800">
          طلبہ کے تاثرات
        </h2>

        <p className="text-center text-gray-600 mt-4">
          ہمارے طلبہ کیا کہتے ہیں
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {testimonials.map((item, index) => (
            <TestimonialCard
              key={index}
              name={item.name}
              country={item.country}
              message={item.message}
            />
          ))}

        </div>

      </Container>

    </section>
  );
}