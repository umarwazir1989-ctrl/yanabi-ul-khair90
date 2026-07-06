"use client";

import { useState } from "react";

type FaqCardProps = {
  question: string;
  answer: string;
};

export default function FaqCard({
  question,
  answer,
}: FaqCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">

      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center p-6 text-right"
      >
        <h3 className="text-xl font-bold text-green-800">
          {question}
        </h3>

        <span className="text-3xl text-green-700">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div className="px-6 pb-6">
          <p className="text-gray-600 leading-8">
            {answer}
          </p>
        </div>
      )}

    </div>
  );
}