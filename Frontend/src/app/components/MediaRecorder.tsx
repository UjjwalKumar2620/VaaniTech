/**
 * Media Recorder Component
 * 
 * Provides camera and microphone access with recording capabilities
 * Matches VaaniTech's purple/gold design theme
 */

import { useState, useRef, useEffect } from 'react';
import { Camera, Mic, Square, Upload, AlertCircle, CheckCircle } from 'react-feather';
import { uploadAudio, uploadVideo } from '../services/api';

export function MediaRecorderComponent() {
    // Camera states
    const [cameraEnabled, setCameraEnabled] = useState(false);
    const [cameraError, setCameraError] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);

    // Audio recording states
    const [isRecording, setIsRecording] = useState(false);
    const [audioError, setAudioError] = useState<string | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);

    // Upload states
    const [uploadStatus, setUploadStatus] = useState<string | null>(null);
    const [uploadError, setUploadError] = useState<string | null>(null);

    /**
     * Enable Camera
     * Requests camera permission and displays live video preview
     */
    const enableCamera = async () => {
        try {
            setCameraError(null);

            // Request camera access
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                }
            });

            // Store stream reference
            streamRef.current = stream;

            setCameraEnabled(true);
            console.log('✓ Camera enabled');
        } catch (error: any) {
            console.error('Camera access error:', error);

            if (error.name === 'NotAllowedError') {
                setCameraError('Camera permission denied. Please allow camera access in your browser settings.');
            } else if (error.name === 'NotFoundError') {
                setCameraError('No camera found on this device.');
            } else {
                setCameraError(`Camera error: ${error.message}`);
            }

            setCameraEnabled(false);
        }
    };

    /**
     * Effect to handle video stream assignment
     * Ensures video element is mounted before assigning stream
     */
    useEffect(() => {
        if (cameraEnabled && videoRef.current && streamRef.current) {
            console.log('Assigning stream to video element');
            videoRef.current.srcObject = streamRef.current;
        }
    }, [cameraEnabled]);

    /**
     * Disable Camera
     * Stops camera stream
     */
    const disableCamera = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }

        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }

        setCameraEnabled(false);
        console.log('✓ Camera disabled');
    };

    /**
     * Start Audio Recording
     * Requests microphone permission and begins recording
     */
    const startRecording = async () => {
        try {
            setAudioError(null);
            setUploadStatus(null);
            setUploadError(null);

            // Request microphone access
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    sampleRate: 44100
                }
            });

            // Create MediaRecorder
            const mediaRecorder = new MediaRecorder(stream, {
                mimeType: 'audio/webm' // WebM is widely supported
            });

            // Clear previous chunks
            audioChunksRef.current = [];

            // Collect audio data
            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            // Handle recording stop
            mediaRecorder.onstop = async () => {
                // Create blob from chunks
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                console.log('✓ Recording stopped, size:', audioBlob.size, 'bytes');

                // Upload audio
                await handleAudioUpload(audioBlob);

                // Stop all tracks
                stream.getTracks().forEach(track => track.stop());
            };

            // Start recording
            mediaRecorder.start();
            mediaRecorderRef.current = mediaRecorder;
            setIsRecording(true);

            console.log('✓ Recording started');
        } catch (error: any) {
            console.error('Microphone access error:', error);

            if (error.name === 'NotAllowedError') {
                setAudioError('Microphone permission denied. Please allow microphone access in your browser settings.');
            } else if (error.name === 'NotFoundError') {
                setAudioError('No microphone found on this device.');
            } else {
                setAudioError(`Microphone error: ${error.message}`);
            }

            setIsRecording(false);
        }
    };

    /**
     * Stop Audio Recording
     */
    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            console.log('✓ Stopping recording...');
        }
    };

    /**
     * Handle Audio Upload
     * Uploads recorded audio to backend
     */
    const handleAudioUpload = async (audioBlob: Blob) => {
        try {
            setUploadStatus('Uploading audio...');

            const result = await uploadAudio(audioBlob, `recording_${Date.now()}.webm`);

            setUploadStatus(`✓ Audio uploaded successfully! (${result.file.filename})`);
            setUploadError(null);

            console.log('✓ Audio uploaded:', result);

            // Clear success message after 5 seconds
            setTimeout(() => setUploadStatus(null), 5000);
        } catch (error: any) {
            console.error('Upload error:', error);
            setUploadError(`Upload failed: ${error.message}`);
            setUploadStatus(null);
        }
    };

    /**
     * Cleanup on unmount
     */
    useEffect(() => {
        return () => {
            disableCamera();
            if (mediaRecorderRef.current && isRecording) {
                mediaRecorderRef.current.stop();
            }
        };
    }, [isRecording]);

    return (
        <div className="w-full max-w-4xl mx-auto p-6">
            {/* Header */}
            <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-[#FFB300] to-[#9D4EDD] bg-clip-text text-transparent">
                    Media Recording Studio
                </h2>
                <p className="text-white/70 mt-2">
                    Enable your camera and record audio messages
                </p>
            </div>

            {/* Camera Section */}
            <div className="mb-8 bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                        <Camera size={24} className="text-[#FFB300]" />
                        Camera
                    </h3>

                    <button
                        onClick={cameraEnabled ? disableCamera : enableCamera}
                        className={`interactive px-6 py-2 rounded-full font-semibold transition-all ${cameraEnabled
                            ? 'bg-red-500 hover:bg-red-600 text-white'
                            : 'bg-gradient-to-r from-[#FFB300] to-[#9D4EDD] text-white hover:shadow-lg'
                            }`}
                    >
                        {cameraEnabled ? 'Disable Camera' : 'Enable Camera'}
                    </button>
                </div>

                {/* Video Preview */}
                {cameraEnabled && (
                    <div className="relative rounded-xl overflow-hidden bg-black aspect-video">
                        <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            muted
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                {/* Camera Placeholder */}
                {!cameraEnabled && (
                    <div className="aspect-video bg-gradient-to-br from-[#301934] to-[#1a0d1f] rounded-xl flex items-center justify-center">
                        <div className="text-center">
                            <Camera size={64} className="text-white/20 mx-auto mb-4" />
                            <p className="text-white/50">Camera preview will appear here</p>
                        </div>
                    </div>
                )}

                {/* Camera Error */}
                {cameraError && (
                    <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3">
                        <AlertCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
                        <p className="text-red-300 text-sm">{cameraError}</p>
                    </div>
                )}
            </div>

            {/* Audio Recording Section */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                        <Mic size={24} className="text-[#9D4EDD]" />
                        Audio Recording
                    </h3>

                    <button
                        onClick={isRecording ? stopRecording : startRecording}
                        disabled={isRecording && !mediaRecorderRef.current}
                        className={`interactive px-6 py-2 rounded-full font-semibold transition-all flex items-center gap-2 ${isRecording
                            ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
                            : 'bg-gradient-to-r from-[#9D4EDD] to-[#FFB300] text-white hover:shadow-lg'
                            }`}
                    >
                        {isRecording ? (
                            <>
                                <Square size={16} fill="currentColor" />
                                Stop Recording
                            </>
                        ) : (
                            <>
                                <Mic size={16} />
                                Start Recording
                            </>
                        )}
                    </button>
                </div>

                {/* Recording Indicator */}
                {isRecording && (
                    <div className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                            <p className="text-red-300 font-semibold">Recording in progress...</p>
                        </div>
                    </div>
                )}

                {/* Audio Error */}
                {audioError && (
                    <div className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3">
                        <AlertCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
                        <p className="text-red-300 text-sm">{audioError}</p>
                    </div>
                )}

                {/* Upload Status */}
                {uploadStatus && (
                    <div className="mb-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-start gap-3">
                        <CheckCircle size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
                        <p className="text-green-300 text-sm">{uploadStatus}</p>
                    </div>
                )}

                {/* Upload Error */}
                {uploadError && (
                    <div className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3">
                        <AlertCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
                        <p className="text-red-300 text-sm">{uploadError}</p>
                    </div>
                )}

                {/* Instructions */}
                <div className="mt-4 p-4 bg-white/5 rounded-lg">
                    <p className="text-white/60 text-sm">
                        <strong className="text-white/80">Instructions:</strong> Click "Start Recording" to begin capturing audio.
                        Speak clearly into your microphone. Click "Stop Recording" when finished.
                        Your recording will be automatically uploaded to the server.
                    </p>
                </div>
            </div>
        </div>
    );
}
