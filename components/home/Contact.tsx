import Container from "../ui/Container";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";

export default function Contact() {
  return (
    <section id="contact-form" className="py-24 bg-gray-50">
      <Container>

        <h2 className="text-4xl font-bold text-center text-green-800">
          ہم سے رابطہ کریں
        </h2>

        <p className="text-center mt-4 text-gray-600">
          کسی بھی سوال یا معلومات کے لیے فارم پُر کریں۔
        </p>

        <form className="max-w-2xl mx-auto mt-12">

          <Input
            label="آپ کا نام"
            placeholder="اپنا نام درج کریں"
          />

          <Input
            label="ای میل"
            type="email"
            placeholder="example@email.com"
          />

          <Textarea
            label="پیغام"
            placeholder="اپنا پیغام لکھیں..."
          />

          <div className="text-center">
            <Button>
              پیغام بھیجیں
            </Button>
          </div>

        </form>

      </Container>
    </section>
  );
}