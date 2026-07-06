export default function About() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-green-800">
            ینابیع الخیر کیا ہے؟
          </h2>

          <p className="mt-6 text-gray-600 max-w-3xl mx-auto leading-8">
            ینابیع الخیر ایک جدید آن لائن اسلامی تعلیمی نظام ہے
            جس کا مقصد قرآن و سنت کی مستند تعلیم کو دنیا بھر
            کے طلبہ تک آسان، معیاری اور مؤثر انداز میں پہنچانا ہے۔
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white shadow rounded-xl p-8 text-center">
            <div className="text-5xl">📚</div>

            <h3 className="text-2xl font-bold mt-4">
              معیاری تعلیم
            </h3>

            <p className="mt-4 text-gray-600">
              جدید نصاب اور مستند علمی مواد۔
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-8 text-center">
            <div className="text-5xl">👨‍🏫</div>

            <h3 className="text-2xl font-bold mt-4">
              تجربہ کار اساتذہ
            </h3>

            <p className="mt-4 text-gray-600">
              ماہر علماء کرام کی نگرانی میں تعلیم۔
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-8 text-center">
            <div className="text-5xl">💻</div>

            <h3 className="text-2xl font-bold mt-4">
              آن لائن تعلیم
            </h3>

            <p className="mt-4 text-gray-600">
              دنیا کے کسی بھی مقام سے تعلیم حاصل کریں۔
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}