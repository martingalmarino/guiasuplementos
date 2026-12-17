export function PageFallback() {
  return (
    <div className="mx-auto w-full max-w-[1120px] animate-pulse px-5 py-14 sm:px-8">
      <div className="h-3 w-28 rounded-xs bg-line" />
      <div className="mt-5 h-12 w-full max-w-xl rounded-md bg-surface" />
      <div className="mt-4 h-24 max-w-2xl rounded-md bg-surface" />
    </div>
  );
}
