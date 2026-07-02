"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth/auth-context";

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();

  const getDashboardLink = () => {
    if (!user) return "/login";
    switch (user.role.toUpperCase()) {
      case "PARTICIPANT":
        return "/participant/dashboard";
      case "DEVELOPER":
        return "/developer/dashboard";
      case "ORGANIZER":
        return "/organizer/dashboard";
      case "CLIENT":
        return "/client/dashboard";
      case "ADMIN":
        return "/admin/dashboard";
      default:
        return "/login";
    }
  };

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-sm shadow-md">
              T
            </span>
            Texesuk
          </Link>
          <nav className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link
                  href={getDashboardLink()}
                  className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
                >
                  Dashboard
                </Link>
                <div className="h-4 w-px bg-slate-200" />
                <span className="text-sm text-slate-500 hidden sm:inline">
                  Hello, <span className="font-semibold text-slate-700">{user?.firstName}</span>
                </span>
                <button
                  onClick={() => logout()}
                  className="text-sm font-medium text-red-600 hover:text-red-700 hover:underline transition-colors focus:outline-none cursor-pointer"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-slate-600 hover:text-slate-900 font-medium text-sm">
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
                >
                  Register
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
