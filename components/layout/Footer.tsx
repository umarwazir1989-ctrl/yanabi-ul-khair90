import Link from "next/link";
import Image from "next/image";
import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer
  data-aos="fade-up"
  className="bg-gradient-to-b from-emerald-900 to-emerald-950 text-white"
>

      <Container>

        <div className="grid gap-12 py-16 md:grid-cols-4">

          {/* Logo & About */}

          <div>

            <div className="flex items-center gap-4">

              <Image
                src="/logo/logo.png"
                alt="ینابیع الخیر"
                width={70}
                height={70}
                className="rounded-full border-2 border-amber-400"
              />

              <div>

                <h3 className="text-2xl font-bold">
                  ینابیع الخیر
                </h3>

                <p className="text-sm text-emerald-200">
                  Online Islamic Academy
                </p>

              </div>

            </div>

            <p className="mt-6 leading-8 text-gray-300">
              قرآن، حدیث، فقہ، عربی زبان اور دیگر اسلامی علوم
              مستند اساتذہ سے دنیا بھر کے طلبہ کے لیے آن لائن۔
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-5 text-xl font-bold text-amber-300">
              اہم روابط
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>
                <Link href="/" className="hover:text-amber-300 transition">
                  صفحہ اول
                </Link>
              </li>

              <li>
                <Link href="/about" className="hover:text-amber-300 transition">
                  تعارف
                </Link>
              </li>

              <li>
                <Link href="/courses" className="hover:text-amber-300 transition">
                  کورسز
                </Link>
              </li>

              <li>
                <Link href="/teachers" className="hover:text-amber-300 transition">
                  اساتذہ
                </Link>
              </li>

              <li>
                <Link href="/contact" className="hover:text-amber-300 transition">
                  رابطہ
                </Link>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-5 text-xl font-bold text-amber-300">
              رابطہ
            </h3>

            <ul className="space-y-4 text-gray-300">

              <li>📞 +92 302 0465572</li>

              <li>📞 +92 319 9143652</li>

              <li>📧 ynabeeulkhair@gmail.com</li>

              <li>📍 پاکستان</li>

            </ul>

          </div>

          {/* Social */}

          <div>

            <h3 className="mb-5 text-xl font-bold text-amber-300">
              ہمارے ساتھ جڑیں
            </h3>

            <div className="flex gap-4">

              <a
                href="#"
                className="rounded-full bg-emerald-700 p-3 transition hover:bg-amber-400 hover:text-emerald-900"
              >
                🌐
              </a>

              <a
                href="#"
                className="rounded-full bg-emerald-700 p-3 transition hover:bg-amber-400 hover:text-emerald-900"
              >
                ▶️
              </a>

              <a
                href="#"
                className="rounded-full bg-emerald-700 p-3 transition hover:bg-amber-400 hover:text-emerald-900"
              >
                💬
              </a>

            </div>

            <p className="mt-6 text-sm leading-7 text-gray-400">
              ہماری تازہ ترین معلومات اور دروس کے لیے ہمارے
              سوشل میڈیا پلیٹ فارمز سے جڑے رہیں۔
            </p>

          </div>

        </div>

        <div className="border-t border-emerald-700 py-6 text-center text-gray-400">

          © {new Date().getFullYear()} ینابیع الخیر۔ جملہ حقوق محفوظ ہیں۔

        </div>

      </Container>

    </footer>
  );
}