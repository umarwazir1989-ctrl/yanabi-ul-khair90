"use client";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function CourseSort({
  value,
  onChange,
}: Props) {
  return (
    <div className="mb-8 flex justify-end">

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-700"
      >
        <option value="default">
          ترتیب منتخب کریں
        </option>

        <option value="title">
          نام کے مطابق
        </option>

        <option value="duration">
          دورانیہ کے مطابق
        </option>

        <option value="level">
          لیول کے مطابق
        </option>

      </select>

    </div>
  );
}