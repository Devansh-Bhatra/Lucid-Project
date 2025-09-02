// app/layout.tsx
import "./globals.css"; // Tailwind ke liye (ye already hoga tumhare project me)
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lucid Email Analyzer",
  description: "Analyze your emails with AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        {/* 🔹 Navbar */}
        <nav className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">Lucid Email Analyzer</h1>
          <div className="space-x-4">
            <a href="/" className="hover:text-indigo-600">Home</a>
            <a href="/#upload" className="hover:text-indigo-600">Upload</a>
            <a href="/#results" className="hover:text-indigo-600">Results</a>
          </div>
        </nav>

        {/* 🔹 Page Content (dynamic) */}
        <main className="p-6">{children}</main>

        {/* 🔹 Footer */}
        <footer className="bg-white text-center py-6 mt-10 border-t">
          <p className="text-gray-500">© 2025 Lucid Email Analyzer. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
