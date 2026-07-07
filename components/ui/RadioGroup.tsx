type RadioGroupProps = {
  label: string;
  name: string;
  options: string[];
};

export default function RadioGroup({
  label,
  name,
  options,
}: RadioGroupProps) {
  return (
    <div className="mb-6">
      <label className="mb-3 block font-semibold text-green-800">
        {label}
      </label>

      <div className="flex flex-wrap gap-6">
        {options.map((option) => (
          <label
            key={option}
            className="flex items-center gap-2"
          >
            <input
              type="radio"
              name={name}
              value={option}
            />

            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}