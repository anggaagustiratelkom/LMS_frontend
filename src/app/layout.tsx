import "./globals.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <header className="bg-blue-600 text-white p-4">
          <nav className="max-w-5xl mx-auto flex justify-between">
            <h1 className="font-bold">Simple LMS</h1>
            <Link href="/courses" className="hover:underline">
              Courses
            </Link>
          </nav>
        </header>

        <main className="max-w-5xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
