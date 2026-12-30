import path from "node:path";

export const UPLOAD_ROOT = path.resolve(process.env.UPLOAD_DIR || "uploads");
