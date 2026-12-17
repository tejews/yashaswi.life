import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 bg-void">
      <div className="text-center max-w-md">
        <h1 className="mb-4 text-display font-light tracking-tight fg-horizon">404</h1>
        <p className="mb-8 text-body fg-muted">
          The thread doesn't lead here. Perhaps it's time to forge a new path.
        </p>
        <Link href="/" className="btn-ritual">
          Return to Origin
        </Link>
      </div>
    </div>
  );
}
