import { DatabaseSync } from "node:sqlite";
export const db = new DatabaseSync("jobs.db");
db.exec(`PRAGMA busy_timeout=5000;
CREATE TABLE IF NOT EXISTS jobs(id INTEGER PRIMARY KEY, title TEXT NOT NULL, category TEXT NOT NULL CHECK(category IN ('IT','Non-IT')),
 description TEXT, responsibilities TEXT, skills TEXT, qualification TEXT, experience TEXT, location TEXT, type TEXT, salary TEXT, openings TEXT, deadline TEXT,
 status TEXT NOT NULL CHECK(status IN ('Published','Unpublished','Hidden')), hot INTEGER);
CREATE TABLE IF NOT EXISTS applications(id INTEGER PRIMARY KEY, job TEXT, name TEXT, email TEXT, phone TEXT, message TEXT, status TEXT DEFAULT 'New');
CREATE TABLE IF NOT EXISTS enquiries(id INTEGER PRIMARY KEY, type TEXT, service TEXT, name TEXT, company TEXT, email TEXT, phone TEXT, country TEXT, message TEXT, created TEXT DEFAULT CURRENT_TIMESTAMP);`);
export type Job = Record<string, string> & { id: number; hot: number };
export const openJobs = () => db.prepare("SELECT * FROM jobs WHERE status='Published' AND (deadline='' OR deadline>=date('now','localtime')) ORDER BY hot DESC, id DESC").all() as unknown as Job[];
