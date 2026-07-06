import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white py-16">

      <Container>

        <div className="grid md:grid-cols-3 gap-12">

          {/* About */}

          <div>

            <h3 className="text-2xl font-bold mb-5">
              ینابیع الخیر
            </h3>

            <p className="leading-8 text-gray-300">
              آن لائن اسلامی تعلیمی ادارہ جہاں قرآن،
              حدیث، فقہ اور عربی زبان کی معیاری تعلیم
              مستند اساتذہ کے ذریعے فراہم کی جاتی ہے۔
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-2xl font-bold mb-5">
              اہم روابط
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>صفحہ اول</li>

              <li>تعارف</li>

              <li>کورسز</li>

              <li>اساتذہ</li>

              <li>رابطہ</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-2xl font-bold mb-5">
              رابطہ
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>📞 +92 300 1234567</li>

              <li>📧 info@yanabiulkhair.com</li>

              <li>📍 پاکستان</li>

            </ul>

          </div>

        </div>

        <hr className="my-10 border-green-700" />

        <p className="text-center text-gray-400">
          © 2026 ینابیع الخیر۔ جملہ حقوق محفوظ ہیں۔
        </p>

      </Container>

    </footer>
  );
}