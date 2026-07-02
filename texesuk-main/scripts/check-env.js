import { readFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");

const requiredEnvFiles = [".env.example"];

function checkEnvFile(filePath) {
  if (!existsSync(filePath)) {
    console.error(`❌ Missing: ${filePath}`);
    return false;
  }

  const content = readFileSync(filePath, "utf-8");
  const vars = content
    .split("\n")
    .filter((line) => line.includes("=") && !line.startsWith("#"))
    .map((line) => line.split("=")[0].trim());

  console.log(`✅ ${filePath} found (${vars.length} variables)`);
  return true;
}

console.log("Checking environment files...\n");

let allValid = true;
for (const file of requiredEnvFiles) {
  const filePath = resolve(rootDir, file);
  if (!checkEnvFile(filePath)) {
    allValid = false;
  }
}

console.log("");
if (allValid) {
  console.log("✅ All environment files present");
} else {
  console.log("❌ Some environment files are missing");
  process.exit(1);
}
