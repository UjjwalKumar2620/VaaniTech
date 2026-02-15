const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

// Load .env file
const envPath = path.join(__dirname, '.env');
const env = dotenv.parse(fs.readFileSync(envPath));

console.log('--- Google OAuth Credential Check ---');

const clientId = env.GOOGLE_CLIENT_ID;
const clientSecret = env.GOOGLE_CLIENT_SECRET;

let hasError = false;

if (!clientId || clientId === 'your_google_client_id_here') {
    console.error('❌ GOOGLE_CLIENT_ID is missing or still default placeholder');
    hasError = true;
} else {
    console.log('✅ GOOGLE_CLIENT_ID is set');
    if (!clientId.endsWith('.apps.googleusercontent.com')) {
        console.warn('⚠️  Warning: Client ID usually ends with .apps.googleusercontent.com');
    }
}

if (!clientSecret || clientSecret === 'your_google_client_secret_here') {
    console.error('❌ GOOGLE_CLIENT_SECRET is missing or still default placeholder');
    hasError = true;
} else {
    console.log('✅ GOOGLE_CLIENT_SECRET is set');
    if (clientSecret.length < 20) {
        console.warn('⚠️  Warning: Client Secret looks unusually short');
    }
}

if (hasError) {
    console.log('\nPlease update your .env file with valid Google Cloud credentials.');
    console.log('See GOOGLE_SETUP.md for instructions.');
    process.exit(1);
} else {
    console.log('\n🎉 Credentials look valid! Restart your backend server to apply changes.');
    process.exit(0);
}
