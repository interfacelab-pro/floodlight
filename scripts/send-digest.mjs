// Usage: node --env-file=.env.local scripts/send-digest.mjs <slug>
// Example: node --env-file=.env.local scripts/send-digest.mjs world-cup-2026-june-23-24-recap

const slug = process.argv[2];
const token = process.env.ADMIN_TOKEN;
const baseUrl = process.argv[3] || "http://localhost:3000";

if (!slug) {
  console.error("Usage: send-digest.mjs <slug> [baseUrl]");
  process.exit(1);
}
if (!token) {
  console.error("Missing ADMIN_TOKEN in .env.local");
  process.exit(1);
}

const res = await fetch(`${baseUrl}/api/send-digest`, {
  method: "POST",
  headers: { "Content-Type": "application/json", "x-admin-token": token },
  body: JSON.stringify({ slug }),
});

const data = await res.json();

if (!res.ok) {
  console.error(`Failed (${res.status}):`, data);
  process.exit(1);
}

console.log(`Sent: ${data.sent}/${data.total} subscribers`);
if (data.errors?.length) {
  console.error("Partial errors:", data.errors);
}