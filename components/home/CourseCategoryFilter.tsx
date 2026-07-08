"use client";

type Props = {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
};

export default function CourseCategoryFilter({
  categories,
  selected,
  onSelect,
}: Props) {
  return (
    <div className="mb-10 flex flex-wrap justify-center gap-3">

      <button
        onClick={() => onSelect("سب")}
        className={`rounded-full px-5 py-2 transition ${
          selected === "سب"
            ? "bg-green-700 text-white"
            : "bg-white border hover:bg-green-50"
        }`}
      >
        سب
      </button>

      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`rounded-full px-5 py-2 transition ${
            selected === category
              ? "bg-green-700 text-white"
              : "bg-white border hover:bg-green-50"
          }`}
        >
          {category}
        </button>
      ))}

    </div>
  );
}