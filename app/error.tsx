"use client";
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (<main className="wrap py-24 text-center"><h1 className="text-2xl">Something went wrong.</h1><p className="mt-3">Please try again.</p>
    {error.digest && <p className="mt-2 text-sm text-muted">Error code: {error.digest}</p>}
    <button onClick={() => reset()} className="btn mt-6 bg-navy text-white">Try again</button></main>);
}
