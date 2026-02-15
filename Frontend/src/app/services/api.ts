/**
 * API Service for Backend Communication
 * 
 * Provides functions to interact with backend endpoints:
 * - Authentication
 * - File uploads
 */

const API_BASE_URL = 'https://vani-tech.vercel.app';

/**
 * Get current authenticated user
 * @returns {Promise<Object>} User object
 */
export async function getUser() {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/user`, {
            credentials: 'include' // Include cookies for session
        });

        if (!response.ok) {
            throw new Error('Not authenticated');
        }

        const data = await response.json();
        return data.user;
    } catch (error) {
        console.error('Get user error:', error);
        throw error;
    }
}

/**
 * Check authentication status
 * @returns {Promise<Object>} { isAuthenticated, user }
 */
export async function checkAuthStatus() {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/status`, {
            credentials: 'include'
        });

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Check auth status error:', error);
        return { isAuthenticated: false, user: null };
    }
}

/**
 * Logout current user
 * @returns {Promise<Object>} Logout response
 */
export async function logout() {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/logout`, {
            credentials: 'include'
        });

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Logout error:', error);
        throw error;
    }
}

/**
 * Upload audio file
 * @param {Blob} audioBlob - Audio blob to upload
 * @param {string} filename - Optional filename
 * @returns {Promise<Object>} Upload response with file info
 */
export async function uploadAudio(audioBlob: Blob, filename: string = 'recording.webm') {
    try {
        const formData = new FormData();
        formData.append('audio', audioBlob, filename);

        const response = await fetch(`${API_BASE_URL}/api/upload-audio`, {
            method: 'POST',
            body: formData,
            credentials: 'include' // Important for session
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Upload failed');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Upload audio error:', error);
        throw error;
    }
}

/**
 * Upload video file
 * @param {Blob} videoBlob - Video blob to upload
 * @param {string} filename - Optional filename
 * @returns {Promise<Object>} Upload response with file info
 */
export async function uploadVideo(videoBlob: Blob, filename: string = 'recording.webm') {
    try {
        const formData = new FormData();
        formData.append('video', videoBlob, filename);

        const response = await fetch(`${API_BASE_URL}/api/upload-video`, {
            method: 'POST',
            body: formData,
            credentials: 'include'
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Upload failed');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Upload video error:', error);
        throw error;
    }
}

/**
 * Get Google OAuth login URL
 * @returns {string} Login URL
 */
export function getGoogleLoginUrl() {
    return `${API_BASE_URL}/auth/google`;
}

// Chat with AI
export const chatWithAI = async (messages: { role: string, content: string }[]) => {
    try {
        const token = localStorage.getItem('token') || '';
        const headers: any = {
            'Content-Type': 'application/json'
        };
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${API_BASE_URL}/api/ai/chat`, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({ messages }),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.details || errorData.error || 'Failed to get AI response');
        }

        return await response.json();
    } catch (error) {
        console.error('AI Chat Error:', error);
        throw error;
    }
};

// Review Interview
export const reviewInterview = async (transcript: string, topic?: string, question?: string) => {
    try {
        const token = localStorage.getItem('token') || '';
        const headers: any = {
            'Content-Type': 'application/json'
        };
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${API_BASE_URL}/api/ai/review`, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({
                transcript,
                topic,
                question
            }),
        });

        if (!response.ok) {
            throw new Error('Failed to get assessment');
        }

        return await response.json();
    } catch (error) {
        console.error('AI Review Error:', error);
        throw error;
    }
};
