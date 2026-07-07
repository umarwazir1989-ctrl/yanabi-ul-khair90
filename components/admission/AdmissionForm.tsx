import RadioGroup from "../ui/RadioGroup";
import { courses } from "@/data/courses";
import Container from "../ui/Container";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";
import Select from "../ui/Select";

export default function AdmissionForm() {
  return (
    <section className="py-24 bg-gray-50">
      <Container>
        <div className="max-w-3xl mx-auto rounded-2xl bg-white p-10 shadow-lg">

          <h2 className="text-center text-3xl font-bold text-green-700">
            داخلہ فارم
          </h2>

          <p className="mt-4 text-center text-gray-600">
            براہِ کرم تمام معلومات درست درج کریں۔
          </p>

          <form className="mt-10">

            <Input
              label="طالب علم کا نام"
              placeholder="اپنا پورا نام لکھیں"
            />

            <Input
              label="والد کا نام"
              placeholder="والد کا پورا نام"
            />

            <Input
              label="ای میل"
              type="email"
              placeholder="example@email.com"
            />

            <Input
              label="موبائل نمبر"
              type="tel"
              placeholder="03XXXXXXXXX"
            />

            <Input
              label="واٹس ایپ نمبر"
              type="tel"
              placeholder="03XXXXXXXXX"
            />

            <Input
              label="ملک"
              placeholder="Pakistan"
            />

            <Input
              label="شہر"
              placeholder="Lahore"
            />

            <Input
              label="عمر"
              type="number"
              placeholder="مثلاً 18"
            />

            <Input
              label="تعلیمی قابلیت"
              placeholder="مثلاً میٹرک، ایف اے، عالمیہ"
            />

            <Select
              label="کورس منتخب کریں"
              options={courses.map((course) => course.title)}
            />

            <RadioGroup
              label="جنس"
              name="gender"
              options={[
                "مرد",
                "عورت",
              ]}
            />

            <RadioGroup
              label="کلاس کی قسم"
              name="classType"
              options={[
                "انفرادی (One-to-One)",
                "گروپ کلاس",
              ]}
            />

            <RadioGroup
              label="آپ کس وقت آن لائن کلاس میں شرکت کرنا زیادہ پسند کریں گے؟"
              name="preferredTime"
              options={[
                "صبح",
                "دوپہر",
                "شام",
                "رات",
                "ویک اینڈ",
              ]}
            />

            <Textarea
              label="اضافی معلومات"
              placeholder="اگر کوئی خاص بات لکھنا چاہیں..."
            />

            <div className="mt-8 text-center">
              <Button>
                داخلہ جمع کریں
              </Button>
            </div>

          </form>

        </div>
      </Container>
    </section>
  );
}