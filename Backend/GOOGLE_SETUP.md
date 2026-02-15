# Google OAuth Setup Guide

## ⚠️ Error: "invalid_client"

You're seeing this error because Google OAuth credentials are not configured yet.

## Step-by-Step Setup

### 1. Go to Google Cloud Console
Visit: https://console.cloud.google.com/

### 2. Create/Select Project
- Click "Select a project" at the top
- Click "New Project"
- Name it "VaaniTech" or any name you prefer
- Click "Create"

### 3. Enable Google+ API
- In the left sidebar, go to "APIs & Services" → "Library"
- Search for "Google+ API" or "Google Identity"
- Click on it and click "Enable"

### 4. Configure OAuth Consent Screen
- Go to "APIs & Services" → "OAuth consent screen"
- Select "External" user type
- Click "Create"
- Fill in:
  - App name: **VaaniTech**
  - User support email: **your email**
  - Developer contact: **your email**
- Click "Save and Continue"
- Skip the Scopes page (click "Save and Continue")
- Add test users (your email)
- Click "Save and Continue"

### 5. Create OAuth Credentials
- Go to "APIs & Services" → "Credentials"
- Click "+ CREATE CREDENTIALS" → "OAuth client ID"
- Application type: **Web application**
- Name: **VaaniTech Web Client**
- Authorized redirect URIs - Add:
  ```
  http://localhost:5000/auth/google/callback
  ```
- Click "Create"

### 6. Copy Your Credentials
You'll see a popup with:
- **Client ID**: Looks like `1234567890-abc123xyz.apps.googleusercontent.com`
- **Client Secret**: Looks like `GOCSPX-abc123xyz`

**Keep these safe!**

### 7. Update Backend .env File

Open: `/Users/ujjwalkumar/Downloads/VaaniTech/VaaniTech/Backend/.env`

Replace the placeholder values:

```env
GOOGLE_CLIENT_ID=paste_your_client_id_here
GOOGLE_CLIENT_SECRET=paste_your_client_secret_here
```

### 8. Restart Backend Server

```bash
# Stop the current backend (Ctrl+C in the terminal)
cd /Users/ujjwalkumar/Downloads/VaaniTech/VaaniTech/Backend
npm start
```

### 9. Test Login

1. Go to http://localhost:5173
2. Click "Login"
3. Click "Continue with Google"
4. Should redirect to Google login (no error!)

---

## Quick Reference

**Google Cloud Console**: https://console.cloud.google.com/
**Redirect URI**: `http://localhost:5000/auth/google/callback`
**Backend .env**: `/Backend/.env`

---

## Troubleshooting

### Still seeing "invalid_client"?
- Make sure you copied the entire Client ID and Secret
- Check for extra spaces in the .env file
- Make sure you restarted the backend server

### "Redirect URI mismatch"?
- Double-check the redirect URI in Google Console matches exactly:
  `http://localhost:5000/auth/google/callback`
