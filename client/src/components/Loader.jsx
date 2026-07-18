export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-ink/60">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-sky-light border-t-sky" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
