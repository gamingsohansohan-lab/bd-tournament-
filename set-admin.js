// Run locally on a trusted computer. NEVER upload serviceAccountKey.json to GitHub or Render.
const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");
admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });

async function main() {
  const email = process.argv[2];
  if (!email) throw new Error("Usage: node set-admin.js admin@example.com");
  const user = await admin.auth().getUserByEmail(email);
  await admin.auth().setCustomUserClaims(user.uid, { admin: true });
  console.log(`Admin access enabled for ${email}. Sign out and sign in again.`);
}
main().catch(e => { console.error(e); process.exit(1); });
