type TextareaProps = {
  label: string;
  placeholder: string;
};

export default function Textarea({
  label,
  placeholder,
}: TextareaProps) {
  return (
    <div className="mb-6">
      <label className="block mb-2 font-semibold text-green-800">
        {label}
      </label>

      <textarea
        rows={5}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
      />
    </div>
  );
}