import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createStudentsTable, seedStudents } from "../models/StudentModel.js";

export async function initDb() {
await ensureDatabase();
await testConnection();
await createUsersTable();
await createStudentsTable();
await seedStudents();
}