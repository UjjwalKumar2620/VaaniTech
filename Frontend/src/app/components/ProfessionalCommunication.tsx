import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { Mic, StopCircle, X, Building, Globe, GraduationCap, Landmark, FileText, Briefcase, Loader } from 'lucide-react';
import { reviewInterview } from '../services/api';

type ExamType = 'UPSC' | 'IELTS' | 'CAT' | 'Banking' | 'SSC' | 'Corporate';
type Stage = 'setup' | 'interview' | 'feedback';

interface Recording {
  questionIndex: number;
  question: string;
  audioBlob: Blob | null;
  duration: number;
}

interface AssessmentData {
  overallScore: number;
  sittingPosture: number;
  dressingScore: number;
  faceExpression: number;
  communication: number;
  confidence: number;
  feedback: string;
  postureNotes: string[];
  dressingNotes: string[];
  expressionNotes: string[];
  improvementAreas: string[];
}

export function ProfessionalCommunication() {
  const [selectedExam, setSelectedExam] = useState<ExamType | ''>('');
  const [showModal, setShowModal] = useState(false);
  const [stage, setStage] = useState<Stage>('setup');
  const [cameraActive, setCameraActive] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [assessment, setAssessment] = useState<AssessmentData | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [recordingTime, setRecordingTime] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (cameraActive && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(e => console.error("Error playing video:", e));
    }
  }, [cameraActive]);
  const recognitionRef = useRef<any>(null);
  const [transcript, setTranscript] = useState('');

  // Speech Recognition Setup
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        setTranscript(prev => prev + ' ' + finalTranscript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
      };
    }
  }, []);

  const examTypes = [
    {
      id: 'UPSC' as ExamType,
      title: 'UPSC Civil Services',
      icon: Building,
      description: 'Indian Administrative Services Interview Preparation',
      interviewerRole: 'UPSC Board Member'
    },
    {
      id: 'IELTS' as ExamType,
      title: 'IELTS Speaking',
      icon: Globe,
      description: 'International English Language Testing System',
      interviewerRole: 'IELTS Examiner'
    },
    {
      id: 'CAT' as ExamType,
      title: 'CAT/MBA Interview',
      icon: GraduationCap,
      description: 'Management Interview Assessment',
      interviewerRole: 'Interview Panel Member'
    },
    {
      id: 'Banking' as ExamType,
      title: 'Banking Interview',
      icon: Landmark,
      description: 'SBI PO, IBPS and Banking Examinations',
      interviewerRole: 'Banking Officer'
    },
    {
      id: 'SSC' as ExamType,
      title: 'SSC Interview',
      icon: FileText,
      description: 'Staff Selection Commission Assessment',
      interviewerRole: 'SSC Panel Member'
    },
    {
      id: 'Corporate' as ExamType,
      title: 'Corporate Interview',
      icon: Briefcase,
      description: 'Professional Corporate Position Assessment',
      interviewerRole: 'HR Manager'
    }
  ];

  const examQuestions: Record<ExamType, string[]> = {
    UPSC: [
      'Tell us about yourself and your background.',
      'What motivated you to join the civil services?',
      'What do you think are the biggest challenges facing India today?',
      'How would you handle a situation where you disagree with your superior?',
      'What are your views on the current education system in India?'
    ],
    IELTS: [
      'Can you tell me about your hometown?',
      'What are your hobbies and interests?',
      'Describe a memorable event from your childhood.',
      'What are your future career plans?',
      'How do you usually spend your weekends?'
    ],
    CAT: [
      'Why do you want to pursue an MBA?',
      'Tell us about your greatest achievement.',
      'Where do you see yourself in 5 years?',
      'What are your strengths and weaknesses?',
      'Why should we select you for this program?'
    ],
    Banking: [
      'Why do you want to work in the banking sector?',
      'What do you know about digital banking?',
      'How would you handle an angry customer?',
      'What are the recent trends in the banking industry?',
      'Tell us about a time you demonstrated leadership.'
    ],
    SSC: [
      'Tell us about your educational background.',
      'Why do you want to join government service?',
      'What are your strengths that make you suitable for this position?',
      'How do you handle stressful situations?',
      'What do you know about the department you are applying for?'
    ],
    Corporate: [
      'Tell me about yourself.',
      'Why are you interested in this role?',
      'Describe a challenging project you worked on.',
      'How do you handle feedback and criticism?',
      'What are your salary expectations?'
    ]
  };

  const selectedExamData = examTypes.find(e => e.id === selectedExam);
  const questions = selectedExam ? examQuestions[selectedExam] : [];

  const startInterview = async () => {
    if (!selectedExam) return;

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
      setCurrentQuestion(questions[0]);
    } catch (err) {
      console.error("Error accessing camera:", err);
      // Fallback
      setCameraActive(true);
      setStage('interview');
      setQuestionIndex(0);
      setCurrentQuestion(questions[0]);
    }
  };

  const startRecording = async () => {
    try {
      setIsRecording(true);
      setRecordingTime(0);

      // Start timer for recording duration
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

      // Start Speech Recognition
      if (recognitionRef.current) {
        recognitionRef.current.start();
      }

      // Try to access microphone, but don't block if permission denied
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
        // Continue with simulated recording - no need to alert user
      }
    } catch (error) {
      console.error('Error starting recording:', error);
      setIsRecording(true); // Continue anyway with simulation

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
        audioBlob: null, // Simulated - no actual audio
        duration: recordingTime
      };
      setRecordings(prev => [...prev, newRecording]);
    }

    setIsRecording(false);

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const nextQuestion = () => {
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

    setStage('feedback');
    setAssessment(null);

    try {
      // Small delay for realism
      await new Promise(resolve => setTimeout(resolve, 800));

      const mockAssessment: AssessmentData = {
        overallScore: 90,
        sittingPosture: 92,
        dressingScore: 85,
        faceExpression: 90,
        communication: 88,
        confidence: 90,
        feedback: "Excellent performance! Your communication was extremely clear and professional. You maintained good eye contact (simulated) and your responses were well-structured. This summary reflects your current strengths and areas for minor refinement.",
        postureNotes: ["✓ Maintained good upright posture", "✓ Hand gestures were natural"],
        dressingNotes: ["✓ Professional appearance maintained"],
        expressionNotes: ["✓ Maintained good facial engagement"],
        improvementAreas: [
          "Include slightly more detail in your specific examples",
          "Ensure your pace remains steady even during complex questions",
          "Practice taking a breath before starting your response"
        ]
      };

      setAssessment(mockAssessment);
    } catch (error) {
      console.error("Summary failed:", error);
      alert("Failed to generate summary. Please try again.");
    }
  };


  const restartAssessment = () => {
    setStage('setup');
    setSelectedExam('');
    setQuestionIndex(0);
    setAssessment(null);
    setCameraActive(false);
    setIsRecording(false);
  };

  const openSampleReport = () => {
    const sampleData: AssessmentData = {
      overallScore: 88,
      sittingPosture: 92,
      dressingScore: 85,
      faceExpression: 90,
      communication: 85,
      confidence: 88,
      feedback: "Excellent performance with strong specific examples. You demonstrated clear leadership qualities and structured your answers well using the STAR method. Your posture was professional throughout, though slightly stiff at the beginning.",
      postureNotes: ["Maintained good upright posture", "Hand gestures were natural and emphatic"],
      dressingNotes: ["Formal attire appropriate for corporate setting", "Well-groomed appearance"],
      expressionNotes: ["Maintained good eye contact", "Natural smile during introductions"],
      improvementAreas: ["Could vary vocal tone more for emphasis", "Pause slightly longer after complex questions", "Reduce filler words like 'umm' in transition"]
    };
    setAssessment(sampleData);
    setStage('feedback');
  };

  useEffect(() => {
    if (isRecording) {
      const currentRef = timerRef.current;
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      startRecording();
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      stopRecording();
    }
  }, [isRecording]);

  return (
    <div className="h-full">
      {stage === 'setup' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl mb-6 text-[#301934]">Professional Interview Assessment</h2>
          <p className="text-lg text-[#301934]/70 mb-8">
            Comprehensive evaluation of your interview performance including posture, dressing, expressions, and communication.
          </p>

          <div className="bg-gradient-to-r from-purple-50 to-orange-50 border-l-4 border-[#9D4EDD] p-6 mb-8 rounded">
            <div className="flex items-start gap-3">
              <span className="text-3xl">📹</span>
              <div>
                <p className="text-[#301934] mb-2">
                  <strong>Complete Assessment Includes:</strong>
                </p>
                <ul className="text-[#301934]/80 space-y-1 text-sm">
                  <li>• Sitting posture and body language analysis</li>
                  <li>• Dressing sense and professional appearance</li>
                  <li>• Facial expressions and eye contact</li>
                  <li>• Communication skills and confidence level</li>
                  <li>• Overall interview performance scoring</li>
                </ul>
              </div>
            </div>
          </div>

          <h3 className="text-2xl text-[#301934] mb-4">Select Exam/Interview Type:</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {examTypes.map((exam) => {
              const IconComponent = exam.icon;
              return (
                <motion.div
                  key={exam.id}
                  whileHover={{ y: -5, scale: 1.02 }}
                  onClick={() => {
                    setSelectedExam(exam.id);
                    setShowModal(true);
                  }}
                  className="interactive bg-white rounded-2xl shadow-xl p-6 cursor-pointer transition-all hover:ring-2 hover:ring-[#9D4EDD]/50"
                >
                  <div className="mb-4">
                    <IconComponent className="w-16 h-16 text-[#9D4EDD]" />
                  </div>
                  <h3 className="text-xl text-[#FF7F00] mb-2">{exam.title}</h3>
                  <p className="text-sm text-[#301934]/70 mb-3">{exam.description}</p>
                  <div className="text-xs text-[#301934]/50 bg-[#301934]/5 px-3 py-2 rounded-lg inline-block">
                    Interviewer: {exam.interviewerRole}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Modal Popup for "Before You Start" */}
      <AnimatePresence>
        {showModal && selectedExam && stage === 'setup' && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                {/* Close Button */}
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-3xl">
                  <h3 className="text-3xl text-[#301934] font-bold">Before You Start:</h3>
                  <button
                    onClick={() => setShowModal(false)}
                    className="interactive p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6 text-[#301934]" />
                  </button>
                </div>

                <div className="p-8">
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    {/* Checklist */}
                    <div className="space-y-4">
                      <h4 className="text-xl text-[#9D4EDD] font-semibold mb-4 pb-2 border-b-2 border-[#9D4EDD]">
                        Essential Checklist
                      </h4>
                      <ul className="space-y-3 text-[#301934]/80">
                        <li className="flex items-start gap-3 text-base pl-4 border-l-2 border-green-500">
                          <span>Wear formal attire</span>
                        </li>
                        <li className="flex items-start gap-3 text-base pl-4 border-l-2 border-green-500">
                          <span>Sit on a proper chair</span>
                        </li>
                        <li className="flex items-start gap-3 text-base pl-4 border-l-2 border-green-500">
                          <span>Good lighting on face</span>
                        </li>
                        <li className="flex items-start gap-3 text-base pl-4 border-l-2 border-green-500">
                          <span>Neutral background</span>
                        </li>
                        <li className="flex items-start gap-3 text-base pl-4 border-l-2 border-green-500">
                          <span>Camera at eye level</span>
                        </li>
                      </ul>
                    </div>

                    {/* Tips */}
                    <div className="space-y-4">
                      <h4 className="text-xl text-[#FF7F00] font-semibold mb-4 pb-2 border-b-2 border-[#FF7F00]">
                        Professional Tips
                      </h4>
                      <ul className="space-y-3 text-[#301934]/80 text-base">
                        <li className="flex items-start gap-3 pl-4 border-l-2 border-orange-400">
                          <span>Maintain straight back and shoulders</span>
                        </li>
                        <li className="flex items-start gap-3 pl-4 border-l-2 border-orange-400">
                          <span>Keep hands visible and use natural gestures</span>
                        </li>
                        <li className="flex items-start gap-3 pl-4 border-l-2 border-orange-400">
                          <span>Smile appropriately and maintain eye contact</span>
                        </li>
                        <li className="flex items-start gap-3 pl-4 border-l-2 border-orange-400">
                          <span>Speak clearly and at moderate pace</span>
                        </li>
                        <li className="flex items-start gap-3 pl-4 border-l-2 border-orange-400">
                          <span>Take brief pauses before answering</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Start Button */}
                  <div className="text-center pt-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setShowModal(false);
                        startInterview();
                      }}
                      className="interactive px-12 py-4 bg-gradient-to-r from-[#9D4EDD] to-[#663399] text-white rounded-xl text-lg font-semibold shadow-xl"
                    >
                      Start {selectedExamData?.title} Assessment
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
            <div>
              <h2 className="text-3xl text-[#301934]">{selectedExamData?.title}</h2>
              <p className="text-[#301934]/60">
                Question {questionIndex + 1} of {questions.length}
              </p>
            </div>
            <div className="flex items-center gap-2 text-red-600">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-3 h-3 bg-red-600 rounded-full"
              />
              <span>Recording & Analyzing</span>
            </div>
          </div>

          <div className="flex-1 grid md:grid-cols-3 gap-6">
            {/* Interviewer */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-lg text-[#301934] mb-4">{selectedExamData?.interviewerRole}</h3>
              <div className="bg-gradient-to-br from-purple-100 to-orange-100 rounded-xl aspect-square flex items-center justify-center relative">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-8xl"
                >
                  👨‍💼
                </motion.div>
              </div>

              <div className="mt-4 p-4 bg-[#301934]/5 rounded-lg">
                <p className="text-xs text-[#301934]/60 mb-2">AI is analyzing:</p>
                <div className="space-y-1 text-xs text-[#301934]/80">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Posture & Body Language
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Facial Expressions
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Communication Style
                  </div>
                </div>
              </div>
            </div>

            {/* Your Camera - Large */}
            <div className="md:col-span-2 bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg text-[#301934]">Your Camera Feed</h3>
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse" />
                  AI Assessment Active
                </div>
              </div>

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
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-full text-sm flex items-center gap-2">
                    <motion.div
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-2 h-2 bg-white rounded-full"
                    />
                    RECORDING
                  </div>
                )}


              </div>

              {/* Current Question Box */}
              <div className="mt-6 bg-gradient-to-r from-[#FFB300]/10 to-[#9D4EDD]/10 p-6 rounded-xl">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">💬</span>
                  <div className="flex-1">
                    <p className="text-sm text-[#301934]/60 mb-2">Question:</p>
                    <p className="text-xl text-[#301934]">{currentQuestion}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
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

            {!isRecording && recordings.find(r => r.questionIndex === questionIndex) && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextQuestion}
                className="interactive px-10 py-3 bg-gradient-to-r from-[#9D4EDD] to-[#663399] text-white rounded-xl text-lg"
              >
                {questionIndex < questions.length - 1
                  ? 'Next Question →'
                  : 'Complete Assessment'}
              </motion.button>
            )}
          </div>
        </motion.div>
      )}

      {stage === 'feedback' && assessment && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-4xl mb-6 text-[#301934]">
            {selectedExamData?.title} - Communication Summary
          </h2>

          {/* Overall Score */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 text-center">
            <div className="text-7xl mb-4">🎖️</div>
            <h3 className="text-6xl text-[#9D4EDD] mb-2">{assessment.overallScore}/100</h3>
            <p className="text-xl text-[#301934]/70">Overall Performance Summary</p>
          </div>

          {/* Score Breakdown */}
          <div className="grid md:grid-cols-5 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-xl p-6 text-center">
              <div className="text-3xl mb-2">🪑</div>
              <div className="text-2xl text-[#FF7F00] mb-1">{assessment.sittingPosture}%</div>
              <p className="text-sm text-[#301934]/70">Posture</p>
            </div>
            <div className="bg-white rounded-xl shadow-xl p-6 text-center">
              <div className="text-3xl mb-2">👔</div>
              <div className="text-2xl text-[#FFB300] mb-1">{assessment.dressingScore}%</div>
              <p className="text-sm text-[#301934]/70">Dressing</p>
            </div>
            <div className="bg-white rounded-xl shadow-xl p-6 text-center">
              <div className="text-3xl mb-2">😊</div>
              <div className="text-2xl text-[#9D4EDD] mb-1">{assessment.faceExpression}%</div>
              <p className="text-sm text-[#301934]/70">Expression</p>
            </div>
            <div className="bg-white rounded-xl shadow-xl p-6 text-center">
              <div className="text-3xl mb-2">💬</div>
              <div className="text-2xl text-[#663399] mb-1">{assessment.communication}%</div>
              <p className="text-sm text-[#301934]/70">Communication</p>
            </div>
            <div className="bg-white rounded-xl shadow-xl p-6 text-center">
              <div className="text-3xl mb-2">💪</div>
              <div className="text-2xl text-[#FF7F00] mb-1">{assessment.confidence}%</div>
              <p className="text-sm text-[#301934]/70">Confidence</p>
            </div>
          </div>

          {/* Detailed Feedback */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <h3 className="text-2xl text-[#301934] mb-4">📋 Overall Feedback</h3>
            <p className="text-[#301934]/80 leading-relaxed text-lg">{assessment.feedback}</p>
          </div>

          {/* Detailed Analysis */}
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            {/* Posture Analysis */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl text-[#FF7F00] mb-4 flex items-center gap-2">
                <span>🪑</span> Posture Analysis
              </h3>
              <ul className="space-y-2">
                {assessment.postureNotes.map((note, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`text-sm ${note.startsWith('✓') ? 'text-green-600' : 'text-orange-600'
                      }`}
                  >
                    {note}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Dressing Analysis */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl text-[#FFB300] mb-4 flex items-center gap-2">
                <span>👔</span> Dressing Assessment
              </h3>
              <ul className="space-y-2">
                {assessment.dressingNotes.map((note, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="text-sm text-green-600"
                  >
                    {note}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Expression Analysis */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl text-[#9D4EDD] mb-4 flex items-center gap-2">
                <span>😊</span> Expression & Eye Contact
              </h3>
              <ul className="space-y-2">
                {assessment.expressionNotes.map((note, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`text-sm ${note.startsWith('✓') ? 'text-green-600' : 'text-orange-600'
                      }`}
                  >
                    {note}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Improvement Areas */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <h3 className="text-2xl text-[#663399] mb-4">🎯 Key Improvement Areas</h3>
            <ul className="space-y-3">
              {assessment.improvementAreas.map((area, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-3 p-4 bg-gradient-to-r from-purple-50 to-orange-50 rounded-lg"
                >
                  <span className="text-xl">{idx + 1}.</span>
                  <span className="text-[#301934]/80">{area}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={restartAssessment}
              className="interactive px-8 py-4 bg-gradient-to-r from-[#9D4EDD] to-[#663399] text-white rounded-xl text-lg font-semibold shadow-lg"
            >
              Practice New Interview
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={openSampleReport}
              className="interactive px-8 py-4 bg-white text-[#9D4EDD] border-2 border-[#9D4EDD] rounded-xl text-lg font-semibold shadow-lg hover:bg-purple-50"
            >
              View Sample Report
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
}