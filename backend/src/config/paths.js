
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Root directory for uploaded files
export const UPLOAD_ROOT = path.resolve(
  __dirname,
  "../../uploads"
);
