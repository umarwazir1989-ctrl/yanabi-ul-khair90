import Container from "../ui/Container";
import CourseCard from "./CourseCard";
import SectionTitle from "../ui/SectionTitle";
import { courses } from "@/data/courses";

export default function Courses() {
  return (
    <section id="courses" className="py-24">
      <Container>

        <SectionTitle
          title="نمایاں کورسز"
          subtitle="ہمارے چند اہم آن لائن کورسز"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <CourseCard
              key={index}
              icon={course.icon}
              title={course.title}
              description={course.description}
            />
          ))}
        </div>

      </Container>
    </section>
  );
}