import Link from "next/link";

export default function Hero() {
  return (
    <section
  data-aos="fade-up"
  className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-700 text-white"
>

      {/* Background Decoration */}

      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-amber-300 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-white blur-3xl"></div>
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 py-32 text-center">

        <span className="mb-6 rounded-full bg-amber-400 px-6 py-2 text-sm font-bold text-emerald-900 shadow-lg">
          آن لائن اسلامی تعلیمی نظام
        </span>

        <h1 className="text-5xl font-extrabold leading-relaxed md:text-7xl">
          ینابیع الخیر
        </h1>

        <h2 className="mt-6 text-2xl font-semibold text-amber-300 md:text-3xl">
          Online Islamic Educational System
        </h2>

        <p className="mt-10 max-w-3xl text-lg leading-9 text-emerald-50 md:text-xl">
          قرآن و سنت کی خالص تعلیم کو جدید ٹیکنالوجی کے ذریعے دنیا بھر
          کے طلبہ تک پہنچانے کا ایک معیاری، آسان اور قابلِ اعتماد آن لائن
          تعلیمی پلیٹ فارم۔
        </p>

        <div className="mt-12 flex flex-col gap-5 sm:flex-row">

          <Link
            href="/courses"
            className="rounded-xl bg-amber-400 px-8 py-4 text-lg font-bold text-emerald-900 shadow-lg transition duration-300 hover:scale-105 hover:bg-amber-300"
          >
            📚 کورسز دیکھیں
          </Link>

          <Link
            href="/contact"
            className="rounded-xl border-2 border-white px-8 py-4 text-lg font-bold transition duration-300 hover:bg-white hover:text-emerald-800"
          >
            📞 رابطہ کریں
          </Link>

        </div>

        {/* Stats */}

        <div className="mt-20 grid w-full max-w-5xl gap-6 md:grid-cols-4">

          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">
            <h3 className="text-4xl font-bold text-amber-300">7+</h3>
            <p className="mt-2">آن لائن کورسز</p>
          </div>

          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">
            <h3 className="text-4xl font-bold text-amber-300">6+</h3>
            <p className="mt-2">اساتذہ کرام</p>
          </div>

          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">
            <h3 className="text-4xl font-bold text-amber-300">100+</h3>
            <p className="mt-2">طلبہ</p>
          </div>

          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">
            <h3 className="text-4xl font-bold text-amber-300">24/7</h3>
            <p className="mt-2">آن لائن سہولت</p>
          </div>

        </div>

      </div>

    </section>
  );
}