import type { NextConfig } from "next";
import fs from "fs";
import path from "path";

try {
  const rootPagePath = path.resolve("./src/app/page.tsx");
  if (fs.existsSync(rootPagePath)) {
    fs.unlinkSync(rootPagePath);
    console.log("Automatically deleted conflicting root page.tsx");
  }
} catch (e) {
  console.error("Error deleting conflicting root page.tsx:", e);
}

const nextConfig: NextConfig = {};

export default nextConfig;

