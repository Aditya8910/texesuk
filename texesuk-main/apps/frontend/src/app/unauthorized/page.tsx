import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-6xl font-bold text-gray-900 mb-4">401</h2>
        <p className="text-xl text-gray-600 mb-4">Unauthorized</p>
        <p className="text-gray-500 mb-6">You need to be logged in to access this page.</p>
        <Link href="/login">
          <Button>Go to Login</Button>
        </Link>
      </div>
    </div>
  );
}
