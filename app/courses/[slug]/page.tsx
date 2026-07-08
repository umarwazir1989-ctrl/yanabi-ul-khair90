import FeatureBadge from "@/components/ui/FeatureBadge";
import InfoCard from "@/components/ui/InfoCard";
import { notFound } from "next/navigation";
import { courses } from "@/data/courses";
import { teachers } from "@/data/teachers";
import Container from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CoursePage({
  params,
}: PageProps) {
  const { slug } = await params;

  const course = courses.find(
    (c) => c.slug === slug
  );

  if (!course) {
    notFound();
  }

  const teacher = teachers.find(
    (t) => t.id === course.teacherId
  );

  return (
    <section className="bg-gray-50 py-24">
      <Container>

        <div className="overflow-hidden rounded-2xl bg-white shadow-lg">

          <div className="relative h-72">

            <Image
              src={course.image}
              alt={course.title}
              fill
              className="object-cover"
            />

          </div>

          <div className="p-10">

            <div className="flex items-center gap-4">

              <span className="text-5xl">
                {course.icon}
              </span>

              <div>

                <h1 className="text-4xl font-bold text-green-700">
                  {course.title}
                </h1>

                <p className="mt-2 text-gray-600">
                  {course.shortDescription}
                </p>

              </div>

            </div>

            <p className="mt-8 leading-8 text-gray-700">
              {course.description}
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">

              <InfoCard
                title="مدت"
                value={course.duration}
              />

              <InfoCard
                title="سطح"
                value={course.level}
              />

              <InfoCard
                title="زبان"
                value={course.language}
              />

              <InfoCard
                title="فیس"
                value={course.fee}
              />

              <InfoCard
                title="ہفتہ وار کلاسیں"
                value={course.classesPerWeek}
              />

              <InfoCard
                title="کلاس کی قسم"
                value={course.classType}
              />

              <InfoCard
                title="کلاس شیڈول"
                value={course.classSchedule}
              />

              <InfoCard
                title="بیچ"
                value={course.batch}
              />

            </div>

            {teacher && (
              <div className="mt-12 rounded-xl border p-6">

                <h2 className="text-2xl font-bold text-green-700">
                  کورس انسٹرکٹر
                </h2>

                <div className="mt-6 flex items-center gap-5">

                  <Image
                    src={teacher.image}
                    alt={teacher.name}
                    width={90}
                    height={90}
                    className="rounded-full object-cover"
                  />

                  <div>

                    <h3 className="text-xl font-bold">
                      {teacher.name}
                    </h3>

                    <p className="text-gray-600">
                      {teacher.specialization}
                    </p>

                    <Link
                      href={`/teachers/${teacher.id}`}
                      className="mt-3 inline-block text-green-700 hover:underline"
                    >
                      مکمل پروفائل دیکھیں →
                    </Link>

                  </div>

                </div>

              </div>
            )}

            <div className="mt-12">

              <h2 className="text-2xl font-bold text-green-700">
                کورس کی خصوصیات
              </h2>

              <div className="mt-6 flex flex-wrap gap-4">

                {course.certificate && (
                  <FeatureBadge label="🎓 سرٹیفکیٹ" />
                )}

                {course.liveClasses && (
                  <FeatureBadge label="💻 Live Classes" />
                )}

                {course.recordings && (
                  <FeatureBadge label="🎥 کلاس ریکارڈنگ" />
                )}

                {course.admissionOpen && (
                  <FeatureBadge label="✅ داخلہ جاری ہے" />
                )}

              </div>

            </div>
<div className="mt-14 flex flex-col gap-5 md:flex-row">

  <Link
    href="/admission"
    className="rounded-xl bg-green-700 px-8 py-4 text-center text-white transition hover:bg-green-800"
  >
    ابھی داخلہ لیں
  </Link>

  {teacher && (
    <a
      href={`https://wa.me/${teacher.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-xl border border-green-700 px-8 py-4 text-center text-green-700 transition hover:bg-green-700 hover:text-white"
    >
      واٹس ایپ پر رابطہ کریں
    </a>
  )}

</div>

            <div className="mt-12">

              <h2 className="text-2xl font-bold text-green-700">
                کورس کے مقاصد
              </h2>

              <ul className="mt-5 list-disc space-y-2 pr-6">

                {course.objectives.map((item) => (
                  <li key={item}>
                    {item}
                  </li>
                ))}

              </ul>

            </div>

            <div className="mt-12">

              <h2 className="text-2xl font-bold text-green-700">
                نصاب
              </h2>

              <ul className="mt-5 list-disc space-y-2 pr-6">

                {course.curriculum.map((item) => (
                  <li key={item}>
                    {item}
                  </li>
                ))}

              </ul>

            </div>

            <div className="mt-12">

              <h2 className="text-2xl font-bold text-green-700">
                داخلے کے لیے ضروری چیزیں
              </h2>

              <ul className="mt-5 list-disc space-y-2 pr-6">

                {course.requirements.map((item) => (
                  <li key={item}>
                    {item}
                  </li>
                ))}

              </ul>

            </div>

            <div className="mt-12">

              <h2 className="text-2xl font-bold text-green-700">
                کورس مکمل ہونے کے بعد
              </h2>

              <ul className="mt-5 list-disc space-y-2 pr-6">

                {course.outcomes.map((item) => (
                  <li key={item}>
                    {item}
                  </li>
                ))}

              </ul>

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}