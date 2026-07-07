import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AdmissionForm from "@/components/admission/AdmissionForm";

export default function AdmissionPage() {
  return (
    <>
      <Header />

      <section className="bg-green-700 py-20 text-white">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h1 className="text-5xl font-bold">
            داخلہ فارم
          </h1>

          <p className="mt-5 text-xl">
            ہمارے کسی بھی آن لائن کورس میں داخلہ لینے کے لیے فارم مکمل کریں۔
          </p>
        </div>
      </section>

      <AdmissionForm />

      <Footer />
    </>
  );
}