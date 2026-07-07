import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

export default function AboutPage() {
  return (
    <>
      <Header />

      <section className="py-24">
        <Container>
          <SectionTitle
            title="ہمارے بارے میں"
            subtitle="ینابیع الخیر کا مختصر تعارف"
          />

          <div className="mt-10 text-lg leading-9 text-gray-700">
            <p>
              ینابیع الخیر ایک آن لائن اسلامی تعلیمی ادارہ ہے جس کا مقصد
              قرآن و سنت کی صحیح تعلیم کو جدید ٹیکنالوجی کے ذریعے دنیا بھر
              کے طلبہ تک پہنچانا ہے۔
            </p>

            <p className="mt-6">
              ہمارے کورسز میں تجوید، حفظ، عربی زبان، حدیث، فقہ،
              عقیدہ اور دیگر اسلامی علوم شامل ہیں۔
            </p>
          </div>
        </Container>
      </section>

      <Footer />
    </>
  );
}