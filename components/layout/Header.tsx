import Image from "next/image";
import Link from "next/link";

import TopBar from "./TopBar";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <>
      <TopBar />

      <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/95 backdrop-blur-md shadow-lg">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link
            href="/"
            className="flex items-center gap-5 group"
          >

            <div className="overflow-hidden rounded-full border-4 border-amber-400 bg-white p-1 shadow-lg transition duration-300 group-hover:scale-105">

              <Image
                src="/logo/logo.png"
                alt="ینابیع الخیر"
                width={72}
                height={72}
                className="rounded-full object-cover"
                priority
              />

            </div>

            <div>

              <h1 className="text-4xl font-extrabold tracking-wide text-emerald-800 transition duration-300 group-hover:text-amber-600">

                ینابیع الخیر

              </h1>

              <p className="mt-1 text-sm text-gray-500">

                Online Islamic Educational System

              </p>

            </div>

          </Link>

        </div>

      </header>

      <Navbar />
    </>
  );
}