// Helper script to validate GEMINI_API_KEY availability for local troubleshooting.
// Usage: node scripts/validate-gemini.js
const key = process.env.GEMINI_API_KEY || require('fs').existsSync('.env') ? require('fs').readFileSync('.env','utf8').split('\n').find(l=>l.startsWith('GEMINI_API_KEY=')) : null;
console.log('Checking GEMINI_API_KEY presence...');
if (!key) {
  console.log('No GEMINI_API_KEY found in environment or .env. The app will run in fallback mode.');
  process.exit(1);
}
const raw = (process.env.GEMINI_API_KEY) || (key && key.split('=')[1]);
if (!raw || raw.trim() === '' || raw.includes('MY_GEMINI_API_KEY')) {
  console.log('GEMINI_API_KEY is empty or placeholder. Replace with a real key.');
  process.exit(1);
}
console.log('GEMINI_API_KEY appears set. For full verification, restart server and check /api/health.');
process.exit(0);
