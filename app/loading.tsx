export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="flex flex-col items-center gap-6">
        <div className="h-16 w-16 animate-spin rounded-full border-2 border-white/20 border-t-ember" />
        <div className="text-xs uppercase tracking-[0.4em] text-white/60">Igniting performance</div>
      </div>
    </div>
  );
}
