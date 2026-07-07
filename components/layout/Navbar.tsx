"use client";

import Link from "next/link";
import { useState } from "react";
import { navigation } from "@/data/navigation";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("/");

  return (
    <nav className="bg-green-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between py-4">

          <h2 className="text-2xl font-bold">
            ینابیع الخیر
          </h2>

          {/* Desktop Menu + Theme Toggle */}

          <div className="hidden md:flex items-center gap-6">

            <ul className="flex gap-8 text-lg font-semibold">

              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setActive(item.href)}
                    className={`transition hover:text-yellow-300 ${
                      active === item.href
                        ? "text-yellow-300"
                        : "text-white"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}

            </ul>

            <ThemeToggle />

          </div>

          {/* Mobile Button */}

          <button
            className="md:hidden text-3xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>

        </div>

        {/* Mobile Menu */}

        {isOpen && (

          <ul className="md:hidden flex flex-col gap-5 pb-6 text-lg">

            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => {
                    setActive(item.href);
                    setIsOpen(false);
                  }}
                  className={
                    active === item.href
                      ? "text-yellow-300"
                      : "text-white"
                  }
                >
                  {item.title}
                </Link>
              </li>
            ))}

          </ul>

        )}

      </div>
    </nav>
  );
}