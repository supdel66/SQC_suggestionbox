"use client";

import Image from "next/image";

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-blue-900 to-blue-800 shadow-lg z-40 hidden md:block">
      {/* Logo Section */}
      <div className="p-6 border-b border-blue-700 flex items-center justify-center">
        <Image
          src="/banner.svg"
          alt="SQC Logo"
          width={220}
          height={120}
          className="w-full h-auto"
          priority
        />
      </div>

      {/* Navigation Items */}
      <nav className="p-4">
        <ul className="space-y-2">
          <li>
            <a
              href="/"
              className="text-white hover:bg-blue-700 px-4 py-3 rounded-lg block transition font-medium"
            >
              🏠 Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="text-white hover:bg-blue-700 px-4 py-3 rounded-lg block transition font-medium"
            >
              ℹ️ About
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="text-white hover:bg-blue-700 px-4 py-3 rounded-lg block transition font-medium"
            >
              📧 Contact
            </a>
          </li>
        </ul>
      </nav>

      {/* Footer Text */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-700 text-center">
        <p className="text-xs text-blue-200">SQC Suggestion Box</p>
      </div>
    </aside>
  );
}
