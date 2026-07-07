type FeatureBadgeProps = {
  label: string;
};

export default function FeatureBadge({
  label,
}: FeatureBadgeProps) {
  return (
    <div className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
      {label}
    </div>
  );
}