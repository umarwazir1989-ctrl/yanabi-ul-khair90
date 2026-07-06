import TeacherCard from "../ui/TeacherCard";
import Container from "../ui/Container";

const teachers = [
  {
    image: "/teachers/teacher1.jpg",
    name: "حافظ عبد اللہ فاروقی",
    subject: "شیخ الحدیث",
  },
  {
    image: "/teachers/teacher2.jpg",
    name: "حافظ ثناء اللہ فاروقی",
    subject: "استاد",
  },
  {
    image: "/teachers/teacher3.jpg",
    name: "  عثمان وزیر",
    subject: "استاد",
  },
];

export default function Teachers() {
  return (
    <section className="py-24 bg-gray-50">
      <Container>
        <h2 className="text-4xl font-bold text-center text-green-800">
          ہمارے اساتذہ کرام
        </h2>

        <p className="text-center text-gray-600 mt-4">
          تجربہ کار اور مستند اساتذہ کی نگرانی میں تعلیم حاصل کریں۔
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {teachers.map((teacher, index) => (
            <TeacherCard
              key={index}
              image={teacher.image}
              name={teacher.name}
              subject={teacher.subject}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}