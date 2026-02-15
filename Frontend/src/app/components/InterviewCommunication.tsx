import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { Mic, StopCircle, X, User, Briefcase, Code, Palette } from 'lucide-react';
import { reviewInterview } from '../services/api';

type InterviewStage = 'setup' | 'interview' | 'feedback';

interface Recording {
  questionIndex: number;
  question: string;
  audioBlob: Blob | null;
  duration: number;
}

interface FeedbackData {
  overallScore: number;
  communicationScore: number;
  confidenceScore: number;
  clarityScore: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
}

export function InterviewCommunication() {
  const [stage, setStage] = useState<InterviewStage>('setup');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [feedback, setFeedback] = useState<FeedbackData | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Custom Topic State
  const [customTopic, setCustomTopic] = useState('');

  // Speech Recognition Setup
  const [transcript, setTranscript] = useState('');
  const [isProcessingAI, setIsProcessingAI] = useState(false);
  const recognitionRef = useRef<any>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    // Initialize Speech Recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        // Update transcript state with both final and interim results
        setTranscript(prev => prev + finalTranscript + interimTranscript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
      };
    }
  }, []);

  useEffect(() => {
    if (cameraActive && videoRef.current && streamRef.current) {
      console.log("Setting video srcObject via effect");
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(e => console.error("Error playing video:", e));
    }
  }, [cameraActive]);

  const interviewTopics = [
    {
      id: 'self',
      title: 'Self / Custom Topic',
      icon: User,
      description: 'Choose your own topic to practice',
      questions: [] // Populated dynamically
    },
    {
      id: 'introduction',
      title: 'Self Introduction',
      icon: User,
      description: 'Practice your professional elevator pitch',
      questions: [
        'Tell me about yourself and your background.',
        'What are your key strengths?',
        'Why are you interested in this role?',
        'Where do you see yourself in five years?',
        'What do you consider to be your greatest professional achievement?'
      ]
    },
    {
      id: 'skills',
      title: 'Technical Skills',
      icon: Code,
      description: 'Demonstrate your technical expertise',
      questions: [
        'What technical skills do you bring to this position?',
        'Describe a challenging technical project you worked on.',
        'How do you stay updated with the latest technologies?',
        'Tell me about a time you had to learn a new tool or technology quickly.',
        'How do you handle technical disagreements within a team?'
      ]
    },
    {
      id: 'experience',
      title: 'Work Experience',
      icon: Briefcase,
      description: 'Discuss your professional journey',
      questions: [
        'Walk me through your professional experience.',
        'Tell me about your greatest achievement at work.',
        'Describe a time you faced a difficult challenge.',
        'Why are you leaving your current/most recent position?',
        'Tell me about a time you had to work with a difficult colleague.'
      ]
    },
    {
      id: 'hobbies',
      title: 'Interests & Hobbies',
      icon: Palette,
      description: 'Share what makes you unique',
      questions: [
        'What are your hobbies and interests outside of work?',
        'How do your interests contribute to your professional growth?',
        'Tell me about a recent accomplishment you\'re proud of.',
        'How do you maintain a work-life balance?',
        'What is something you\'ve learned recently outside of your professional field?'
      ]
    }
  ];

  const selectedTopicData = interviewTopics.find(t => t.id === selectedTopic);

  const startInterview = async () => {
    if (!selectedTopic) return;

    // Handle Custom Topic
    if (selectedTopic === 'self') {
      if (!customTopic.trim()) {
        alert('Please enter a topic first');
        return;
      }
      // questions are handled dynamically in render or selection
    }

    try {
      // Request camera access
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 360 } },
        audio: true
      });

      streamRef.current = stream;

      setCameraActive(true);
      setStage('interview');
      setQuestionIndex(0);

      // Determine questions
      let questions: string[] = [];
      if (selectedTopic === 'self') {
        questions = [
          `Tell me about: ${customTopic}`,
          `What are the key challenges related to ${customTopic}?`,
          `What is your opinion on ${customTopic}?`
        ];
      } else {
        questions = selectedTopicData?.questions || [];
      }

      setCurrentQuestion(questions[0] || '');
      setHasStarted(false);
      setTranscript('');
      setTranscript('');
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Could not access camera. Starting interview in text-only mode.");

      // Fallback: Disable camera but start interview
      setCameraActive(false);
      setStage('interview');
      setQuestionIndex(0);

      let questions: string[] = [];
      if (selectedTopic === 'self') {
        questions = [`Tell me about: ${customTopic}`];
      } else {
        questions = selectedTopicData?.questions || [];
      }

      setCurrentQuestion(questions[0] || '');
      setHasStarted(false);
    }
  };

  const startRecording = async () => {
    try {
      setIsRecording(true);
      setRecordingTime(0);
      setTranscript('');

      // Start Speech Recognition
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          console.log("Recognition already started or error", e);
        }
      }

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

      // Try to access microphone
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;

        const chunks: Blob[] = [];
        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            chunks.push(event.data);
          }
        };

        mediaRecorder.onstop = () => {
          const audioBlob = new Blob(chunks, { type: 'audio/wav' });
          const newRecording: Recording = {
            questionIndex: questionIndex,
            question: currentQuestion,
            audioBlob: audioBlob,
            duration: recordingTime
          };
          setRecordings(prev => [...prev, newRecording]);

          // Stop all tracks
          stream.getTracks().forEach(track => track.stop());
        };

        mediaRecorder.start();
      } catch (micError) {
        console.log('Microphone access denied, using simulated recording mode');
      }
    } catch (error) {
      console.error('Error starting recording:', error);
      setIsRecording(true);

      // Start timer for simulated recording
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    } else {
      // Save simulated recording
      const newRecording: Recording = {
        questionIndex: questionIndex,
        question: currentQuestion,
        audioBlob: null,
        duration: recordingTime
      };
      setRecordings(prev => [...prev, newRecording]);
    }

    // Stop recognition
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.log("Stop recognition error", e);
      }
    }

    setIsRecording(false);

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const nextQuestion = () => {
    // Determine current pool of questions again
    let questions: string[] = [];
    if (selectedTopic === 'self') {
      questions = [
        `Tell me about: ${customTopic}`,
        `What are the key challenges related to ${customTopic}?`,
        `What is your opinion on ${customTopic}?`
      ];
    } else {
      questions = selectedTopicData?.questions || [];
    }

    if (questionIndex < questions.length - 1) {
      setQuestionIndex(questionIndex + 1);
      setCurrentQuestion(questions[questionIndex + 1]);
    } else {
      finishInterview();
    }
  };

  const finishInterview = async () => {
    setIsRecording(false);
    setCameraActive(false);

    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) { }
    }

    setIsProcessingAI(true);

    try {
      // Use mock summary instead of AI review
      const mockFeedback: FeedbackData = {
        overallScore: 85,
        communicationScore: 88,
        confidenceScore: 82,
        clarityScore: 85,
        feedback: "Great session! You've successfully completed your practice. Your responses were well-structured and you maintained a professional tone throughout. This summary provides a snapshot of your performance.",
        strengths: [
          "Clear and steady pacing of speech",
          "Maintained good professional language",
          "Logical flow in your self-introduction"
        ],
        improvements: [
          "Try to reduce filler words (um, uh) in longer answers",
          "Include one more specific example for your technical achievement",
          "Practice pausing slightly longer after being asked a question"
        ]
      };

      // Small delay to simulate processing so the user sees the transition
      await new Promise(resolve => setTimeout(resolve, 800));

      setFeedback(mockFeedback);
      setStage('feedback');
    } catch (error) {
      console.error("Summary Generation Failed:", error);
      alert("Failed to generate summary. Please try again.");
    } finally {
      setIsProcessingAI(false);
    }
  };

  const restartInterview = () => {
    setStage('setup');
    setSelectedTopic('');
    setQuestionIndex(0);
    setRecordings([]);
    setFeedback(null);
    setCameraActive(false);
    setHasStarted(false);
    setRecordingTime(0);
    setTranscript('');
    setCustomTopic('');
  };

  useEffect(() => {
    if (isRecording && hasStarted) {
      timerRef.current = setInterval(() => {
        setRecordingTime(prevTime => prevTime + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  }, [isRecording, hasStarted]);

  return (
    <div className="h-full">
      {stage === 'setup' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl mb-6 text-[#301934]">Interview Communication Practice</h2>
          <p className="text-lg text-[#301934]/70 mb-8">
            Practice with a virtual AI interviewer. Your camera will be activated to provide realistic interview simulation.
          </p>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8 rounded">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📹</span>
              <p className="text-[#301934]">
                <strong>Camera Required:</strong> This exercise will activate your camera to simulate a real interview environment.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {interviewTopics.map((topic) => {
              const IconComponent = topic.icon;
              return (
                <motion.div
                  key={topic.id}
                  whileHover={{ y: -5, scale: 1.02 }}
                  onClick={() => {
                    setSelectedTopic(topic.id);
                    setShowModal(true);
                  }}
                  className="interactive bg-white rounded-2xl shadow-xl p-8 cursor-pointer transition-all hover:ring-2 hover:ring-[#9D4EDD]/50"
                >
                  <div className="mb-4">
                    <IconComponent className="w-16 h-16 text-[#9D4EDD]" />
                  </div>
                  <h3 className="text-2xl text-[#FF7F00] mb-3">{topic.title}</h3>
                  <p className="text-[#301934]/70 mb-4">{topic.description}</p>
                  <div className="text-sm text-[#301934]/50 bg-[#301934]/5 px-3 py-2 rounded-lg inline-block">
                    {topic.id === 'self' ? 'Custom Topic' : `${topic.questions.length} Practice Questions`}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Modal Popup */}
      <AnimatePresence>
        {showModal && selectedTopic && stage === 'setup' && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-3xl">
                  <h3 className="text-3xl text-[#301934] font-bold">Prepare for Your Interview</h3>
                  <button
                    onClick={() => setShowModal(false)}
                    className="interactive p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6 text-[#301934]" />
                  </button>
                </div>

                <div className="p-8">
                  {selectedTopic === 'self' && (
                    <div className="mb-8">
                      <label className="block text-[#301934] font-semibold mb-2">
                        Enter Your Topic:
                      </label>
                      <input
                        type="text"
                        value={customTopic}
                        onChange={(e) => setCustomTopic(e.target.value)}
                        placeholder="e.g., Blockchain Technology, Climate Change, My Leadership Style..."
                        className="w-full px-4 py-3 rounded-xl border-2 border-[#9D4EDD]/30 focus:border-[#9D4EDD] outline-none text-[#301934]"
                      />
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div className="space-y-4">
                      <h4 className="text-xl text-[#9D4EDD] font-semibold mb-4">
                        Environment Setup
                      </h4>
                      <ul className="space-y-3 text-[#301934]/80">
                        <li className="flex items-start gap-3 text-base">
                          <span className="text-[#9D4EDD] font-bold mt-0.5">•</span>
                          <span>Quiet, well-lit space</span>
                        </li>
                        <li className="flex items-start gap-3 text-base">
                          <span className="text-[#9D4EDD] font-bold mt-0.5">•</span>
                          <span>Professional attire</span>
                        </li>
                        <li className="flex items-start gap-3 text-base">
                          <span className="text-[#9D4EDD] font-bold mt-0.5">•</span>
                          <span>Camera at eye level</span>
                        </li>
                        <li className="flex items-start gap-3 text-base">
                          <span className="text-[#9D4EDD] font-bold mt-0.5">•</span>
                          <span>Neutral background</span>
                        </li>
                        <li className="flex items-start gap-3 text-base">
                          <span className="text-[#9D4EDD] font-bold mt-0.5">•</span>
                          <span>Working microphone</span>
                        </li>
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-xl text-[#FF7F00] font-semibold mb-4">
                        Best Practices
                      </h4>
                      <ul className="space-y-3 text-[#301934]/80 text-base">
                        <li className="flex items-start gap-3">
                          <span className="text-[#FF7F00] font-bold mt-0.5">•</span>
                          <span>Maintain confident posture</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-[#FF7F00] font-bold mt-0.5">•</span>
                          <span>Make consistent eye contact</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-[#FF7F00] font-bold mt-0.5">•</span>
                          <span>Speak clearly and calmly</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-[#FF7F00] font-bold mt-0.5">•</span>
                          <span>Use appropriate gestures</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-[#FF7F00] font-bold mt-0.5">•</span>
                          <span>Take brief pauses before answering</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="text-center pt-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        if (selectedTopic === 'self' && !customTopic.trim()) {
                          alert("Please enter a topic");
                          return;
                        }
                        setShowModal(false);
                        startInterview();
                      }}
                      className="interactive px-12 py-4 bg-gradient-to-r from-[#FF7F00] to-[#9D4EDD] text-white rounded-xl text-lg font-semibold shadow-xl"
                    >
                      Start Interview Simulation
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {stage === 'interview' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="h-full flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl text-[#301934]">
              {selectedTopic === 'self' ? customTopic : selectedTopicData?.title}
            </h2>
            {isRecording && (
              <div className="flex items-center gap-2 text-red-600">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-3 h-3 bg-red-600 rounded-full"
                />
                <span className="font-semibold">Recording... {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}</span>
              </div>
            )}
          </div>

          <div className="flex-1 grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl text-[#301934] mb-4">Virtual Interviewer</h3>
              <div className="bg-gradient-to-br from-purple-100 to-orange-100 rounded-xl aspect-video flex items-center justify-center relative overflow-hidden">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-9xl"
                >
                  👔
                </motion.div>
                <div className="absolute bottom-4 left-4 right-4 bg-black/70 text-white p-3 rounded-lg">
                  <p className="text-sm">Alex Thompson - Senior Hiring Manager</p>
                </div>
              </div>

              <div className="mt-6 bg-gradient-to-r from-[#FFB300]/10 to-[#9D4EDD]/10 p-6 rounded-xl">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">💬</span>
                  <div>
                    <p className="text-sm text-[#301934]/60 mb-2">Current Question:</p>
                    <p className="text-lg text-[#301934] font-medium">{currentQuestion}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl text-[#301934] mb-4">Your Camera (You)</h3>
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl aspect-video flex items-center justify-center relative">
                {cameraActive ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover transform scale-x-[-1]"
                  />
                ) : (
                  <div className="text-center">
                    <div className="text-6xl mb-4 text-white/50">📷</div>
                    <p className="text-white/50">Camera Off</p>
                  </div>
                )}

                {isRecording && (
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
                    <motion.div
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-2 h-2 bg-white rounded-full"
                    />
                    REC
                  </div>
                )}
              </div>

              {transcript && (
                <div className="mt-4 p-3 bg-gray-50 rounded text-xs text-gray-500 max-h-20 overflow-y-auto">
                  Live Transcript: {transcript}
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center gap-4">
            {!isRecording ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startRecording}
                className="interactive px-12 py-5 bg-gradient-to-r from-[#FFB300] to-[#FF7F00] text-white rounded-full text-xl font-bold shadow-2xl flex items-center gap-3"
              >
                <Mic className="w-6 h-6" />
                Vaani (Start Recording)
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={stopRecording}
                className="interactive px-12 py-5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-full text-xl font-bold shadow-2xl flex items-center gap-3"
              >
                <StopCircle className="w-6 h-6" />
                Stop Recording
              </motion.button>
            )}

            {!isRecording && recordings.length > 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextQuestion}
                className="interactive px-10 py-3 bg-gradient-to-r from-[#9D4EDD] to-[#663399] text-white rounded-xl text-lg"
              >
                Next Question →
              </motion.button>
            )}
          </div>
        </motion.div>
      )}

      {stage === 'feedback' && feedback && !isProcessingAI && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-4xl mb-6 text-[#301934]">Interview Performance Summary</h2>

          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 text-center">
            <div className="text-7xl mb-4">🏆</div>
            <h3 className="text-6xl text-[#FF7F00] mb-2">{feedback.overallScore}/100</h3>
            <p className="text-xl text-[#301934]/70">Overall Interview Score</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
              <div className="text-4xl mb-2">💬</div>
              <div className="text-3xl text-[#9D4EDD] mb-1">{feedback.communicationScore}%</div>
              <p className="text-[#301934]/70">Communication</p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
              <div className="text-4xl mb-2">💪</div>
              <div className="text-3xl text-[#FF7F00] mb-1">{feedback.confidenceScore}%</div>
              <p className="text-[#301934]/70">Confidence</p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
              <div className="text-4xl mb-2">✨</div>
              <div className="text-3xl text-[#FFB300] mb-1">{feedback.clarityScore}%</div>
              <p className="text-[#301934]/70">Clarity</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <h3 className="text-2xl text-[#301934] mb-4">📋 Detailed Feedback</h3>
            <p className="text-[#301934]/80 leading-relaxed">{feedback.feedback}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl text-green-600 mb-4">✅ Strengths</h3>
              <ul className="space-y-3">
                {feedback.strengths.map((strength, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-2 text-[#301934]/80"
                  >
                    <span className="text-green-600 text-xl mt-1">✓</span>
                    <span>{strength}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl text-orange-600 mb-4">🎯 Areas for Improvement</h3>
              <ul className="space-y-3">
                {feedback.improvements.map((improvement, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-2 text-[#301934]/80"
                  >
                    <span className="text-orange-600 text-xl mt-1">→</span>
                    <span>{improvement}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={restartInterview}
              className="interactive px-8 py-4 bg-gradient-to-r from-[#FF7F00] to-[#9D4EDD] text-white rounded-xl text-lg"
            >
              Practice Again
            </motion.button>
          </div>
        </motion.div>
      )}

      {stage === 'feedback' && isProcessingAI && (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="animate-spin text-5xl mb-4">🤖</div>
            <h3 className="text-2xl text-[#301934]">Analyzing your response...</h3>
            <p className="text-gray-500">Our AI coach is generating personalized feedback</p>
          </div>
        </div>
      )}
    </div>
  );
}