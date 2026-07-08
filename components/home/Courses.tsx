"use client";

import { useMemo, useState } from "react";

import { courses } from "@/data/courses";

import Container from "../ui/Container";
import CourseCard from "../ui/CourseCard";
import CourseSearch from "./CourseSearch";
import CourseCategoryFilter from "./CourseCategoryFilter";
import CourseSort from "./CourseSort";

export default function Courses() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("سب");
  const [sortBy, setSortBy] = useState("default");

  const categories = [...new Set(courses.map((course) => course.category))];

  const filteredCourses = useMemo(() => {
    let filtered = courses.filter((course) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        course.title.toLowerCase().includes(keyword) ||
        course.shortDescription.toLowerCase().includes(keyword) ||
        course.category.toLowerCase().includes(keyword);

      const matchesCategory =
        selectedCategory === "سب" ||
        course.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    if (sortBy === "title") {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sortBy === "duration") {
      filtered.sort((a, b) =>
        a.duration.localeCompare(b.duration)
      );
    }

    if (sortBy === "level") {
      const order = {
        "ابتدائی": 1,
        "متوسط": 2,
        "اعلیٰ": 3,
      };

      filtered.sort(
        (a, b) => order[a.level] - order[b.level]
      );
    }

    return filtered;
  }, [search, selectedCategory, sortBy]);

  return (
    <section
  data-aos="fade-up"
  className="bg-gray-50 py-24"
>
      <Container>

        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-green-700">
            ہمارے کورسز
          </h2>

          <p className="mt-4 text-gray-600">
            قرآن، حدیث، فقہ، عربی اور دیگر اسلامی علوم کے آن لائن کورسز
          </p>
        </div>

        <CourseSearch
          value={search}
          onChange={setSearch}
        />

        <CourseCategoryFilter
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <CourseSort
          value={sortBy}
          onChange={setSortBy}
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.slug}
              slug={course.slug}
              icon={course.icon}
              image={course.image}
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