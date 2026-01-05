"use client";

import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md flex justify-between items-center">
      {/* Logo / App Name */}
      <div className="text-xl font-bold">
        <Link href="/">Auth Ninja</Link>
      </div>

      {/* Links */}
      <div className="flex space-x-6 items-center">
        <Link href="/dashboard" className="hover:text-gray-300 transition">
          Dashboard
        </Link>
        <Link href="/practice" className="hover:text-gray-300 transition">
          Practice
        </Link>
        <LogoutButton />
      </div>
    </nav>
  );
}
