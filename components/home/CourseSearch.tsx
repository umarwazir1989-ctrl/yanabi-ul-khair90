"use client";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function CourseSearch({
  value,
  onChange,
}: Props) {
  return (
    <div className="mb-10 flex justify-center">
      <input
        type="text"
        placeholder="کورس تلاش کریں..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full max-w-xl rounded-xl border border-gray-300 px-5 py-3 text-right outline-none focus:border-green-600 focus:ring-2 focus:ring-green-200"
      />
    </div>
  );
}