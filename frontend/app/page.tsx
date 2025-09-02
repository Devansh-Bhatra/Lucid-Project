"use client";
import { useState, useEffect } from "react";
import { Upload, Mail, BarChart } from "lucide-react";

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [backendMessage, setBackendMessage] = useState<string>("Loading...");

  // ✅ Call backend on page load
  useEffect(() => {
    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
    fetch(`${backendUrl}/hello`)
      .then((res) => {
        if (!res.ok) throw new Error("Backend error");
        return res.text();
      })
      .then((data) => setBackendMessage(data))
      .catch(() => setBackendMessage("⚠ Backend not responding"));
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">Lucid Email Analyzer</h1>
        <div className="space-x-4">
          <a href="#" className="hover:text-indigo-600">Home</a>
          <a href="#upload" className="hover:text-indigo-600">Upload</a>
          <a href="#results" className="hover:text-indigo-600">Results</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="text-center py-20 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <h2 className="text-4xl font-extrabold">Analyze Your Emails in Seconds</h2>
        <p className="mt-4 text-lg">Upload your email data and get instant insights with AI</p>
        <p className="mt-2 text-sm">⚡ Backend says: {backendMessage}</p>
        <button className="mt-6 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-xl shadow hover:bg-gray-100">
          Get Started
        </button>
      </header>

      {/* Upload Section */}
      <section id="upload" className="py-16 max-w-3xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-6">Upload Your File</h3>
        <label className="w-full flex flex-col items-center px-4 py-10 bg-white rounded-2xl shadow-lg border-2 border-dashed border-indigo-400 cursor-pointer">
          <Upload className="w-10 h-10 text-indigo-600 mb-3" />
          <span className="text-gray-600">Drag & drop or click to select a file</span>
          <input type="file" className="hidden" onChange={handleFileChange} />
        </label>
        {file && (
          <p className="mt-4 text-sm text-gray-700">Selected file: {file.name}</p>
        )}
      </section>

      {/* Results Section */}
      <section id="results" className="py-16 bg-gray-100">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-10">Analysis Results</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow p-6 text-center">
              <Mail className="mx-auto w-8 h-8 text-indigo-600 mb-4" />
              <h4 className="font-semibold text-lg">Backend Message</h4>
              <p className="text-gray-600 mt-2">{backendMessage}</p>
            </div>
            <div className="bg-white rounded-2xl shadow p-6 text-center">
              <BarChart className="mx-auto w-8 h-8 text-indigo-600 mb-4" />
              <h4 className="font-semibold text-lg">Status</h4>
              <p className="text-gray-600 mt-2">
                {backendMessage.includes("⚠") ? "❌ Offline" : "✅ Online"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-center py-6 mt-10 border-t">
        <p className="text-gray-500">© 2025 Lucid Email Analyzer. All rights reserved.</p>
      </footer>
    </div>
  );
}
