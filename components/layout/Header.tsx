import TopBar from "./TopBar";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <>
      <TopBar />

      <header className="bg-white shadow-md">

        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-6">

          <div className="flex items-center gap-5">

            <img
              src="/logo/logo.png"
              alt="Yanabi-ul-Khair"
              className="w-20 h-20 object-contain"
            />

            <div>

              <h1 className="text-4xl font-bold text-green-800">

                ینابیع الخیر

              </h1>

              <p className="text-gray-500">

                Online Educational System

              </p>

            </div>

          </div>

        </div>

      </header>

      <Navbar />

    </>
  );
}