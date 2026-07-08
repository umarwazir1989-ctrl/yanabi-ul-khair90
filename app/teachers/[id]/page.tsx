import InfoCard from "@/components/ui/InfoCard";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Container from "@/components/ui/Container";
import { courses } from "@/data/courses";
import { teachers } from "@/data/teachers";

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

          <Image
            src={course.image}
            alt={course.title}
            width={1200}
            height={500}
            className="h-72 w-full object-cover"
          />

          <div className="p-10">

            <div className="flex items-center gap-4">

              <div className="text-5xl">
                {course.icon}
              </div>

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
                title="شیڈول"
                value={course.classSchedule}
              />

              <InfoCard
                title="بیچ"
                value={course.batch}
              />
	<InfoCard
  title="فیس کی قسم"
  value={course.feeType}
/>

<InfoCard
  title="کورس کیٹیگری"
  value={course.category}
/>

<InfoCard
  title="زیادہ سے زیادہ طلبہ"
  value={course.maxStudents.toString()}
/>

<InfoCard
  title="داخلہ"
  value={
    course.admissionOpen
      ? "داخلہ جاری ہے"
      : "داخلہ بند ہے"
  }
/>
<div className="mt-12">

  <h2 className="text-2xl font-bold text-green-700">
    کورس کی سہولیات
  </h2>

  <div className="mt-6 grid gap-5 md:grid-cols-3">

    <InfoCard
      title="سرٹیفکیٹ"
      value={course.certificate ? "✅ موجود" : "❌ نہیں"}
    />

    <InfoCard
      title="Live Classes"
      value={course.liveClasses ? "✅ موجود" : "❌ نہیں"}
    />

    <InfoCard
      title="Recordings"
      value={course.recordings ? "✅ دستیاب" : "❌ دستیاب نہیں"}
    />

  </div>

</div>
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
                کورس کے مقاصد
              </h2>

              <ul className="mt-5 list-disc space-y-2 pr-6">
                {course.objectives.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

            </div>

            <div className="mt-12">

              <h2 className="text-2xl font-bold text-green-700">
                نصاب
              </h2>

              <ul className="mt-5 list-disc space-y-2 pr-6">
                {course.curriculum.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

            </div>

            <div className="mt-12">

              <h2 className="text-2xl font-bold text-green-700">
                داخلے کے لیے ضروری چیزیں
              </h2>

              <ul className="mt-5 list-disc space-y-2 pr-6">
                {course.requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

            </div>

            <div className="mt-12">

              <h2 className="text-2xl font-bold text-green-700">
                کورس مکمل ہونے کے بعد
              </h2>

              <ul className="mt-5 list-disc space-y-2 pr-6">
                {course.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}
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
      className="rounded-xl border border-green-700 px-8 py-4 text-center text-green-700 transition hover:bg-green-700 hover:text-white"
    >
      واٹس ایپ پر رابطہ کریں
    </a>

  )}

</div>