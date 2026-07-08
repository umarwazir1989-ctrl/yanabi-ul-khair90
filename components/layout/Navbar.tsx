"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { navigation } from "@/data/navigation";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();

  return (
    <nav className="sticky top-[112px] z-40 border-t border-emerald-700 bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-800 text-white shadow-xl">

      <div className="mx-auto max-w-7xl px-6">

        <div className="flex items-center justify-between py-4">

          {/* Desktop Menu */}

          <ul className="hidden items-center gap-8 md:flex">

            {navigation.map((item) => {

              const active = pathname === item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`rounded-lg px-4 py-2 text-lg font-semibold transition-all duration-300 ${
                      active
                        ? "bg-amber-400 text-emerald-900 shadow-md"
                        : "hover:bg-amber-400 hover:text-emerald-900"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}

          </ul>

          {/* Theme */}

          <div className="hidden md:block">
            <ThemeToggle />
          </div>

          {/* Mobile Button */}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-3xl transition hover:bg-emerald-600 md:hidden"
          >
            ☰
          </button>

        </div>

        {/* Mobile Menu */}

        {isOpen && (

          <div className="border-t border-emerald-600 pb-6 pt-4 md:hidden">

            <ul className="flex flex-col gap-3">

              {navigation.map((item) => {

                const active = pathname === item.href;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`block rounded-lg px-4 py-3 transition ${
                        active
                          ? "bg-amber-400 text-emerald-900 font-bold"
                          : "hover:bg-emerald-600"
                      }`}
                    >
                      {item.title}
                    </Link>
                  </li>
                );
              })}

            </ul>

            <div className="mt-5">
              <ThemeToggle />
            </div>

          </div>

        )}

      </div>

    </nav>
  );
}