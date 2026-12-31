import Link from "next/link";
export default function NotFound() {
  return (<main className="wrap py-24 text-center"><p className="text-7xl font-extrabold text-blue">404</p><h1 className="mt-4 text-2xl">This page could not be found.</h1><Link href="/" className="btn mt-6 bg-navy text-white">Back to Home</Link></main>);
}
