# BD ELITE ESPORTS — separate Player and Admin sites

## Included
- `player/index.html`: player signup/login, tournament list, registration and status.
- `admin/index.html`: separate admin console (Firebase admin custom claim required).
- `firestore.rules`: Firestore access rules.
- `set-admin.js`: trusted local script to grant the admin custom claim.

## 1. Configure Firebase
1. Open Firebase project `bd-tournament-646f2`.
2. Authentication → Sign-in method → enable **Email/Password**.
3. Authentication → Settings → Authorized domains: add both Render domains after deployment.
4. Firestore Database → Rules: publish the contents of `firestore.rules`.
5. Project settings → General → Your apps → Web app: copy the full Firebase config.
6. In BOTH HTML files replace `YOUR_API_KEY` and `YOUR_APP_ID` with the actual values. Keep project ID and other fields matching your Firebase app.

## 2. Create the first admin securely
1. In Firebase Authentication create the admin user with Email/Password.
2. On your own trusted computer, download a Firebase service-account key from Project settings → Service accounts → Generate new private key.
3. Put it beside `set-admin.js` as `serviceAccountKey.json`. NEVER commit or upload this file.
4. Run:
   - `npm install`
   - `node set-admin.js admin@example.com`
5. Sign out of the admin site and sign in again. The admin panel checks the `admin: true` custom claim.
6. Remove the service-account key from the computer when finished, or store it securely. Do not put it in browser code.

## 3. Deploy two separate Render Static Sites
Push this project folder to a private GitHub repository (do NOT include serviceAccountKey.json).
In Render create two **Static Sites** from the same repository:
- Player site: Root Directory `player`; Build Command leave blank; Publish Directory `.`
- Admin site: Root Directory `admin`; Build Command leave blank; Publish Directory `.`

Use separate Render URLs, for example `bd-elite-players.onrender.com` and `bd-elite-admin.onrender.com`.
Add both exact domains to Firebase Authentication → Authorized domains.

## Important limitations / next setup
- This is a working starter, not a finished commercial tournament platform.
- The current player portal supports one registration per Firebase account. Admin approval changes the status.
- The current roomSecrets rule is admin-only; the starter intentionally does not expose room passwords to players. A secure player-specific room release workflow should be added before sharing room credentials.
- Use Firebase App Check, email verification, anti-spam controls and monitoring before opening public registration widely.
- Never store admin passwords or service-account credentials in HTML, JavaScript, GitHub, or Render static-site environment variables.
- The browser Firebase web config is not a secret; Firestore Rules and Authentication claims enforce access.
