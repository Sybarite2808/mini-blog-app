// pages/404.js
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-24">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-lg text-gray-600 mb-6">Page not found.</p>
      <Link href="/" className="inline-block bg-blue-600 text-white px-4 py-2 rounded">
        Return Home
      </Link>
    </div>
  );
}
