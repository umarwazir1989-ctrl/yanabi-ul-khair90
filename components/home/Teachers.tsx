import TeacherCard from "../ui/TeacherCard";
import Container from "../ui/Container";
import { teachers } from "@/data/teachers";

export default function Teachers() {
  return (
    <section
  data-aos="fade-up"
  className="bg-white py-24"
>
      <Container>
        <h2 className="text-center text-4xl font-bold text-green-800">
          ہمارے اساتذہ کرام
        </h2>

        <p className="mt-4 text-center text-gray-600">
          تجربہ کار اور مستند اساتذہ و استاذات کی نگرانی میں تعلیم حاصل کریں۔
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {teachers.map((teacher) => (
            <TeacherCard
              key={teacher.id}
              id={teacher.id}
              image={teacher.image}
              name={teacher.name}
              subject={teacher.specialization}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}