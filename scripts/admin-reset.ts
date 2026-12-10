/**
 * Emergency password reset when no Super Admin can sign in:
 *   npm run admin:reset -- someone@example.com
 * Prints a temporary password (must be changed at next sign-in), signs the user
 * out everywhere and re-enables the account.
 * With GITHUB_TOKEN + GITHUB_REPO set it updates content/admin-users.json in the
 * repo; otherwise the local .data/admin-users.json.
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { generatePassword, hashPassword } from "../src/lib/password";

interface UsersFile {
  users: Array<{ email: string; passwordHash: string; mustChangePassword: boolean; active: boolean; sessionVersion: number }>;
}

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email) throw new Error("Usage: npm run admin:reset -- <email>");
  const { GITHUB_TOKEN: token, GITHUB_REPO: repo, GITHUB_BRANCH: branch = "main" } = process.env;
  const temp = generatePassword();

  const apply = async (file: UsersFile) => {
    const user = file.users.find((u) => u.email === email);
    if (!user) throw new Error(`No admin user with email ${email}.`);
    user.passwordHash = await hashPassword(temp);
    user.mustChangePassword = true;
    user.active = true;
    user.sessionVersion += 1;
    return file;
  };

  if (token && repo) {
    const url = `https://api.github.com/repos/${repo}/contents/content/admin-users.json`;
    const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" };
    const res = await fetch(`${url}?ref=${branch}`, { headers });
    if (!res.ok) throw new Error(`Couldn't read the users file from GitHub (${res.status}).`);
    const json = (await res.json()) as { content: string; sha: string };
    const file = await apply(JSON.parse(Buffer.from(json.content, "base64").toString("utf8")));
    const put = await fetch(url, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        message: "[admin] Command line: Reset an admin password",
        content: Buffer.from(JSON.stringify(file, null, 2) + "\n").toString("base64"),
        sha: json.sha,
        branch,
      }),
    });
    if (!put.ok) throw new Error(`Couldn't save to GitHub (${put.status}).`);
  } else {
    const p = path.join(process.cwd(), ".data", "admin-users.json");
    const file = await apply(JSON.parse(readFileSync(p, "utf8")));
    writeFileSync(p, JSON.stringify(file, null, 2) + "\n");
  }
  console.log(`Temporary password for ${email}: ${temp}\nIt must be changed at the next sign-in.`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
