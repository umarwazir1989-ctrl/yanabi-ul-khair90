type SelectProps = {
  label: string;
  options: string[];
};

export default function Select({
  label,
  options,
}: SelectProps) {
  return (
    <div className="mb-6">
      <label className="mb-2 block font-semibold text-green-800">
        {label}
      </label>

      <select
        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
      >
        <option>
          منتخب کریں
        </option>

        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}