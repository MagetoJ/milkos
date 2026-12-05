'use client';

export function Spinner({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block animate-spin rounded-full border-2 border-[#176044]/25 border-t-[#176044] ${className}`}
    />
  );
}

export function LoadingScreen({ label = 'Loading…' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen items-center justify-center gap-2.5 bg-[#F6F7F4] text-sm text-[#5E6B64]"
    >
      <Spinner className="h-5 w-5" />
      <span>{label}</span>
    </div>
  );
}
