# VaaniTech Backend

Backend server for VaaniTech application with Google OAuth authentication and media file upload capabilities.

## Features

- ✅ Google OAuth 2.0 authentication
- ✅ Audio file upload (up to 10MB)
- ✅ Video file upload (up to 50MB)
- ✅ CORS enabled for frontend communication
- ✅ Session management
- ✅ Protected API endpoints

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **Passport.js** - Google OAuth authentication
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing

## Project Structure

```
Backend/
├── config/
│   └── passport.js          # Passport.js Google OAuth configuration
├── middleware/
│   └── auth.js              # Authentication middleware
├── routes/
│   ├── auth.js              # Authentication routes
│   └── upload.js            # File upload routes
├── uploads/
│   ├── audio/               # Audio file storage
│   └── video/               # Video file storage
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies and scripts
├── server.js                # Main server file
└── README.md                # This file
```

## Setup Instructions

### 1. Install Dependencies

```bash
cd Backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file from the template:

```bash
cp .env.example .env
```

Edit `.env` and add your Google OAuth credentials:

```env
GOOGLE_CLIENT_ID=your_actual_client_id
GOOGLE_CLIENT_SECRET=your_actual_client_secret
```

### 3. Get Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select existing)
3. Enable **Google+ API**
4. Navigate to **Credentials → Create Credentials → OAuth 2.0 Client ID**
5. Add authorized redirect URI: `http://localhost:5000/auth/google/callback`
6. Copy **Client ID** and **Client Secret** to your `.env` file

### 4. Start the Server

For development (with auto-reload):
```bash
npm run dev
```

For production:
```bash
npm start
```

The server will start on **http://localhost:5000**

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/auth/google` | Initiate Google OAuth login | No |
| GET | `/auth/google/callback` | OAuth callback handler | No |
| GET | `/auth/user` | Get current user info | Yes |
| GET | `/auth/status` | Check auth status | No |
| GET | `/auth/logout` | Logout user | Yes |

### File Upload

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/upload-audio` | Upload audio file | Yes |
| POST | `/api/upload-video` | Upload video file | Yes |

### Health Check

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/health` | Server health check | No |

## Usage Examples

### Login with Google

From frontend, redirect user to:
```
http://localhost:5000/auth/google
```

### Upload Audio File

```javascript
const formData = new FormData();
formData.append('audio', audioBlob, 'recording.webm');

const response = await fetch('http://localhost:5000/api/upload-audio', {
  method: 'POST',
  body: formData,
  credentials: 'include' // Important for session cookies
});

const result = await response.json();
console.log(result);
```

### Upload Video File

```javascript
const formData = new FormData();
formData.append('video', videoBlob, 'recording.webm');

const response = await fetch('http://localhost:5000/api/upload-video', {
  method: 'POST',
  body: formData,
  credentials: 'include'
});

const result = await response.json();
console.log(result);
```

## File Upload Specifications

### Audio Files
- **Max Size:** 10MB
- **Allowed Formats:** webm, mp4, mpeg, wav, ogg, mp3
- **Storage Location:** `/uploads/audio/`
- **Naming Pattern:** `audio_<timestamp>_<original-name>`

### Video Files
- **Max Size:** 50MB
- **Allowed Formats:** webm, mp4, ogg, quicktime
- **Storage Location:** `/uploads/video/`
- **Naming Pattern:** `video_<timestamp>_<original-name>`

## Security Features

- ✅ Session-based authentication with secure cookies
- ✅ Protected upload endpoints (authentication required)
- ✅ File type validation (MIME type checking)
- ✅ File size limits to prevent DOS attacks
- ✅ CORS restricted to frontend URL only
- ✅ Environment variables for sensitive data

## Development

### Running in Development Mode

```bash
npm run dev
```

This uses `nodemon` for automatic server restart on file changes.

### Testing the Server

Check if server is running:
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "ok",
  "message": "VaaniTech Backend Server is running",
  "timestamp": "2026-02-15T09:24:51.000Z"
}
```

## Troubleshooting

### Port 5000 Already in Use

Change the port in `.env`:
```env
PORT=5001
```

### CORS Errors

Ensure `FRONTEND_URL` in `.env` matches your frontend URL:
```env
FRONTEND_URL=http://localhost:5173
```

### Google OAuth Not Working

1. Verify credentials in `.env` are correct
2. Check callback URL in Google Console matches: `http://localhost:5000/auth/google/callback`
3. Ensure Google+ API is enabled in your project

### Upload Fails

1. Check file size is within limits (10MB audio, 50MB video)
2. Verify file format is supported
3. Ensure user is authenticated
4. Check uploads directory has write permissions

## License

ISC
