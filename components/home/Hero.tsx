import Button from "../ui/Button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-green-700 to-green-900 text-white">

      <div className="max-w-7xl mx-auto px-6 py-28 text-center">

        <h2 className="text-5xl font-extrabold leading-relaxed">

          ینابیع الخیر

        </h2>

        <h3 className="text-3xl mt-3 font-semibold">

          Online Educational System

        </h3>

        <p className="mt-8 text-xl text-green-100 max-w-3xl mx-auto leading-9">

          قرآن و سنت کی تعلیم کو جدید ٹیکنالوجی کے ذریعے دنیا بھر
          کے طلبہ تک پہنچانے کا ایک جامع اور معیاری آن لائن تعلیمی نظام۔

        </p>

        <div className="mt-10 flex justify-center gap-6">

          <Link
            href="#"
            className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-lg font-semibold transition"
          >
            داخلہ حاصل کریں
          </Link>

          <Link
            href="#"
            className="border border-white hover:bg-white hover:text-green-800 px-8 py-4 rounded-lg font-semibold transition"
          >
            مزید جانیں
          </Link>

        </div>

      </div>

    </section>
  );
}