import { createHash, randomUUID } from "node:crypto";
import { link, mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

export async function saveWaitlistSignup(email: string) {
  const signup = { email, joinedAt: new Date().toISOString() };
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (url && token) {
    const response = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(["HSETNX", "composr:waitlist", email, JSON.stringify(signup)]),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`Waitlist storage returned HTTP ${response.status}`);

    const { result } = await response.json() as { result?: unknown };
    if (result !== 0 && result !== 1) throw new Error("Waitlist storage rejected the write");
    return;
  }

  if (url || token || process.env.VERCEL) throw new Error("Waitlist storage configuration is incomplete");

  const directory = process.env.WAITLIST_DIRECTORY || join(process.cwd(), ".data", "waitlist");
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const key = createHash("sha256").update(email).digest("hex");
  const temporary = join(directory, `.${randomUUID()}.tmp`);

  try {
    await writeFile(temporary, JSON.stringify(signup) + "\n", { mode: 0o600, flag: "wx" });
    // Linking the complete file saves one entry per address even when requests arrive together.
    await link(temporary, join(directory, `${key}.json`));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
  } finally {
    await rm(temporary, { force: true });
  }
}
