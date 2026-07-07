import Container from "../ui/Container";
import CourseCard from "./CourseCard";
import SectionTitle from "../ui/SectionTitle";
import { courses } from "@/data/courses";

export default function Courses() {
  return (
    <section id="courses" className="py-24 bg-gray-50">
      <Container>

        <SectionTitle
          title="نمایاں کورسز"
          subtitle="ہمارے چند اہم آن لائن کورسز"
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard
              key={course.slug}
              slug={course.slug}
              image={course.image}
              icon={course.icon}
              title={course.title}
              shortDescription={course.shortDescription}
              level={course.level}
              duration={course.duration}
            />
          ))}
        </div>

      </Container>
    </section>
  );
}