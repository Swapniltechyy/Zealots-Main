import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
      <h2 className="text-2xl font-black uppercase tracking-wider text-black">Page Not Found</h2>
      <p className="text-xs text-neutral-500 mt-2 max-w-sm">
        The requested archival link does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 px-6 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors"
      >
        Return to Home
      </Link>
    </div>
  );
}
