import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex items-center justify-center px-4 py-24 bg-gray-50">
      <div className="text-center max-w-lg">
        <div className="text-7xl font-black text-blue-900 mb-4">404</div>
        <h1 className="text-3xl font-bold mb-4">Page not found</h1>
        <p className="text-gray-600 mb-8">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="bg-blue-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-800 transition">Go Home</Link>
          <Link href="/contact" className="border border-gray-300 px-6 py-3 rounded-lg font-bold hover:bg-white transition">Contact Us</Link>
        </div>
      </div>
    </main>
  );
}
