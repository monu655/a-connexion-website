import { createClient, InValue } from "@libsql/client";
const client = createClient({ url: process.env.TURSO_DATABASE_URL || "file:jobs.db", authToken: process.env.TURSO_AUTH_TOKEN });
const schema = `CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY, value TEXT);
CREATE TABLE IF NOT EXISTS photos(id INTEGER PRIMARY KEY, title TEXT, type TEXT, data TEXT);
CREATE TABLE IF NOT EXISTS cvs(application INTEGER PRIMARY KEY, name TEXT, data TEXT);
CREATE TABLE IF NOT EXISTS jobs(id INTEGER PRIMARY KEY, title TEXT NOT NULL, category TEXT NOT NULL CHECK(category IN ('IT','Non-IT')),
 description TEXT, responsibilities TEXT, skills TEXT, qualification TEXT, experience TEXT, location TEXT, type TEXT, salary TEXT, openings TEXT, deadline TEXT,
 status TEXT NOT NULL CHECK(status IN ('Published','Unpublished','Hidden')), hot INTEGER);
CREATE TABLE IF NOT EXISTS applications(id INTEGER PRIMARY KEY, job TEXT, name TEXT, email TEXT, phone TEXT, message TEXT, status TEXT DEFAULT 'New');
CREATE TABLE IF NOT EXISTS enquiries(id INTEGER PRIMARY KEY, type TEXT, service TEXT, name TEXT, company TEXT, email TEXT, phone TEXT, country TEXT, message TEXT, created TEXT DEFAULT CURRENT_TIMESTAMP);`;
export type Job = Record<string, string> & { id: number; hot: number };
let ready: Promise<unknown> | undefined;
export async function query(sql: string, ...args: InValue[]) {
  ready ??= client.executeMultiple(schema).catch(e => { ready = undefined; throw e; });
  await ready;
  return (await client.execute({ sql, args })).rows as unknown as Job[];
}
export const openJobs = async () => (await query("SELECT * FROM jobs WHERE status='Published' AND (deadline='' OR deadline>=date('now','+330 minutes')) ORDER BY hot DESC, id DESC")).map(j => ({ ...j, location: String(j.location).replace(/\b\w/g, c => c.toUpperCase()) }) as unknown as Job);
