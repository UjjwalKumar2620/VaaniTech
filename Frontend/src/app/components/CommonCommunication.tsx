import { motion } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { Mic, StopCircle, Target, Ear, Users, Mic2, FileText, CheckCircle, TrendingUp, AlertTriangle, Play, Volume2 } from 'lucide-react';

type PracticeMode = 'menu' | 'custom' | 'active-listening' | 'topic-choice';

interface FeedbackData {
  score: number;
  pros: string[];
  cons: string[];
  improvementZones: string[];
  detailedReview: string;
}

export function CommonCommunication() {
  const [mode, setMode] = useState<PracticeMode>('menu');
  const [topicChoice, setTopicChoice] = useState<'own' | 'ai' | null>(null);
  const [aiGeneratedTopic, setAiGeneratedTopic] = useState('');
  const [topicApproved, setTopicApproved] = useState(false);
  const [customTopic, setCustomTopic] = useState('');
  const [customParagraph, setCustomParagraph] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackData | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState('');

  // Mock AI listening exercise
  const listeningExercises = [
    {
      audio: "The global economy is experiencing significant shifts due to technological advancement and changing consumer behavior. Companies must adapt quickly to remain competitive in this dynamic environment.",
      question: "What are the main factors affecting the global economy according to the passage?"
    },
    {
      audio: "Effective leadership requires a combination of emotional intelligence, strategic thinking, and the ability to inspire others. Leaders must also be willing to take calculated risks and learn from failures.",
      question: "What are the key qualities mentioned for effective leadership?"
    },
    {
      audio: "Climate change poses one of the greatest challenges of our time. It requires collective action from governments, businesses, and individuals to reduce carbon emissions and transition to sustainable practices.",
      question: "What type of action is needed to address climate change?"
    }
  ];

  const [currentExercise, setCurrentExercise] = useState(listeningExercises[0]);
  const [userAnswer, setUserAnswer] = useState('');

  // Simulate recording timer
  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    setHasRecorded(false);
    setFeedback(null);
    
    const timer = setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);

    // Store timer ID to clear it later
    (window as any).recordingTimer = timer;
  };

  const stopRecording = () => {
    setIsRecording(false);
    setHasRecorded(true);
    if ((window as any).recordingTimer) {
      clearInterval((window as any).recordingTimer);
    }
  };

  const generateMockFeedback = (): FeedbackData => {
    const scores = [75, 80, 85, 88, 90, 82, 87];
    const randomScore = scores[Math.floor(Math.random() * scores.length)];

    return {
      score: randomScore,
      pros: [
        "Clear articulation and proper pronunciation",
        "Good pace of speech - not too fast or slow",
        "Confident tone throughout the presentation",
        "Logical structure and flow of ideas"
      ],
      cons: [
        "Occasional filler words ('um', 'uh', 'like')",
        "Could use more pauses for emphasis",
        "Limited variation in pitch and tone",
        "Some redundant phrases could be eliminated"
      ],
      improvementZones: [
        "Practice eliminating filler words - record yourself and review",
        "Work on strategic pausing to emphasize key points",
        "Vary your tone to maintain audience engagement",
        "Use more descriptive and impactful vocabulary",
        "Add relevant examples to support your main points"
      ],
      detailedReview: `Your overall communication was ${randomScore >= 85 ? 'excellent' : 'good'} with a score of ${randomScore}/100. You demonstrated strong foundational skills in public speaking. Your articulation was clear, making it easy for listeners to understand your message. The pace was appropriate, giving the audience time to process information. However, there's room for improvement in reducing filler words and adding more vocal variety. Consider recording yourself regularly to identify patterns and track improvement. With focused practice on the identified areas, you'll see significant enhancement in your communication effectiveness.`
    };
  };

  const completeSpeech = () => {
    const mockFeedback = generateMockFeedback();
    setFeedback(mockFeedback);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startListeningExercise = () => {
    setIsListening(true);
    setUserAnswer('');
    
    // Simulate AI speaking
    const randomExercise = listeningExercises[Math.floor(Math.random() * listeningExercises.length)];
    setCurrentExercise(randomExercise);

    // Show question after "listening"
    setTimeout(() => {
      setCurrentQuestion(randomExercise.question);
    }, 5000);
  };

  const submitListeningAnswer = () => {
    // Mock feedback for listening exercise
    alert("Great job! Your answer shows good comprehension of the material. You identified the key points effectively.");
    setIsListening(false);
    setUserAnswer('');
    setCurrentQuestion('');
  };

  return (
    <div className="h-full">
      {mode === 'menu' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl mb-6 text-[#301934]">Common Communication</h2>
          <p className="text-lg text-[#301934]/70 mb-8">
            Choose a practice mode to enhance your communication skills
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Custom Practice Mode */}
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="interactive bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#FF7F00]/20 to-[#FFB300]/10 rounded-2xl mb-4">
                <Target className="w-12 h-12 text-[#FF7F00]" strokeWidth={2} />
              </div>
              <h3 className="text-2xl text-[#FF7F00] mb-3">Self Custom Practice</h3>
              <p className="text-[#301934]/70 mb-6">
                Choose your own topic or provide a paragraph, then practice speaking. 
                Our AI will analyze your speech and provide detailed feedback on your performance.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMode('custom')}
                className="interactive w-full px-6 py-3 bg-gradient-to-r from-[#FF7F00] to-[#FFB300] text-white rounded-lg"
              >
                Start Custom Practice
              </motion.button>
            </motion.div>

            {/* Active Listening Mode */}
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="interactive bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#9D4EDD]/20 to-[#663399]/10 rounded-2xl mb-4">
                <Ear className="w-12 h-12 text-[#9D4EDD]" strokeWidth={2} />
              </div>
              <h3 className="text-2xl text-[#9D4EDD] mb-3">Active Listening</h3>
              <p className="text-[#301934]/70 mb-6">
                Listen to AI-generated passages and answer comprehension questions. 
                This exercise enhances your listening skills and helps you retain information better.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMode('active-listening')}
                className="interactive w-full px-6 py-3 bg-gradient-to-r from-[#9D4EDD] to-[#663399] text-white rounded-lg"
              >
                Start Active Listening
              </motion.button>
            </motion.div>

            {/* Body Language */}
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="interactive bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#FF7F00]/20 to-[#FFB300]/10 rounded-2xl mb-4">
                <Users className="w-12 h-12 text-[#FF7F00]" strokeWidth={2} />
              </div>
              <h3 className="text-2xl text-[#FF7F00] mb-3">Body Language</h3>
              <p className="text-[#301934]/70 mb-6">
                Master non-verbal communication with interactive exercises and real-time feedback on your gestures and posture.
              </p>
              <button className="w-full px-6 py-3 bg-[#FFB300] text-[#301934] rounded-lg hover:bg-[#FF7F00] hover:text-white transition-colors">
                Coming Soon
              </button>
            </motion.div>

            {/* Public Speaking */}
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="interactive bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#9D4EDD]/20 to-[#663399]/10 rounded-2xl mb-4">
                <Mic2 className="w-12 h-12 text-[#9D4EDD]" strokeWidth={2} />
              </div>
              <h3 className="text-2xl text-[#9D4EDD] mb-3">Public Speaking</h3>
              <p className="text-[#301934]/70 mb-6">
                Practice presenting to an audience and learn techniques to engage listeners and deliver impactful speeches.
              </p>
              <button className="w-full px-6 py-3 bg-[#FFB300] text-[#301934] rounded-lg hover:bg-[#FF7F00] hover:text-white transition-colors">
                Coming Soon
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}

      {mode === 'custom' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-4xl text-[#301934]">Self Custom Practice</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setMode('menu');
                setFeedback(null);
                setHasRecorded(false);
                setCustomTopic('');
                setCustomParagraph('');
              }}
              className="interactive px-4 py-2 bg-[#301934]/10 text-[#301934] rounded-lg"
            >
              ← Back to Menu
            </motion.button>
          </div>

          {!hasRecorded && !feedback && (
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
              <h3 className="text-2xl text-[#FF7F00] mb-4">Setup Your Practice</h3>
              
              <div className="mb-6">
                <label className="block text-[#301934] mb-2">Topic (Optional)</label>
                <input
                  type="text"
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  placeholder="e.g., Climate Change, Leadership Skills, Technology Impact"
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#FFB300]/30 focus:border-[#FFB300] outline-none"
                />
              </div>

              <div className="mb-6">
                <label className="block text-[#301934] mb-2">Your Content (Optional)</label>
                <textarea
                  value={customParagraph}
                  onChange={(e) => setCustomParagraph(e.target.value)}
                  placeholder="Write the paragraph or points you want to speak about..."
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#FFB300]/30 focus:border-[#FFB300] outline-none resize-none"
                />
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-orange-50 p-8 rounded-xl text-center">
                <div className="flex items-center justify-center mb-4">
                  {isRecording ? (
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center"
                    >
                      <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                        <StopCircle className="w-10 h-10 text-white" strokeWidth={2.5} />
                      </div>
                    </motion.div>
                  ) : (
                    <div className="w-20 h-20 bg-gradient-to-br from-[#FF7F00] to-[#9D4EDD] rounded-full flex items-center justify-center">
                      <Mic className="w-12 h-12 text-white" strokeWidth={2.5} />
                    </div>
                  )}
                </div>
                
                {isRecording && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="mb-4"
                  >
                    <div className="text-4xl text-[#FF7F00] mb-2">{formatTime(recordingTime)}</div>
                    <p className="text-[#301934]/70">Recording in progress...</p>
                  </motion.div>
                )}

                {!isRecording && (
                  <div>
                    <p className="text-lg text-[#301934]/70 mb-4">
                      Click the button below to start speaking
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={startRecording}
                      className="interactive px-8 py-4 bg-gradient-to-r from-[#FF7F00] to-[#9D4EDD] text-white rounded-xl text-lg flex items-center gap-2 mx-auto"
                    >
                      <Mic className="w-5 h-5" />
                      Start Recording
                    </motion.button>
                  </div>
                )}

                {isRecording && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={stopRecording}
                    className="interactive px-8 py-4 bg-red-500 text-white rounded-xl text-lg flex items-center gap-2 mx-auto"
                  >
                    <StopCircle className="w-5 h-5" />
                    Stop Recording
                  </motion.button>
                )}
              </div>
            </div>
          )}

          {hasRecorded && !feedback && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-xl p-8 text-center"
            >
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-2xl text-[#301934] mb-4">Recording Complete!</h3>
              <p className="text-lg text-[#301934]/70 mb-6">
                Duration: {formatTime(recordingTime)}
              </p>
              <p className="text-[#301934]/70 mb-8">
                Click the button below to get AI-powered feedback on your speech
              </p>
              <div className="flex gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setHasRecorded(false);
                    setRecordingTime(0);
                  }}
                  className="interactive px-6 py-3 bg-[#301934]/10 text-[#301934] rounded-lg"
                >
                  Re-record
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={completeSpeech}
                  className="interactive px-8 py-4 bg-gradient-to-r from-[#FF7F00] to-[#9D4EDD] text-white rounded-xl text-lg"
                >
                  Complete Speech & Get Feedback
                </motion.button>
              </div>
            </motion.div>
          )}

          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Score */}
              <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                <div className="text-6xl mb-4">
                  {feedback.score >= 85 ? '🌟' : feedback.score >= 70 ? '👍' : '💪'}
                </div>
                <h3 className="text-5xl text-[#FF7F00] mb-2">{feedback.score}/100</h3>
                <p className="text-xl text-[#301934]/70">Overall Communication Score</p>
              </div>

              {/* Detailed Review */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl text-[#301934] mb-4">📋 Detailed Review</h3>
                <p className="text-[#301934]/80 leading-relaxed">{feedback.detailedReview}</p>
              </div>

              {/* Pros and Cons */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h3 className="text-2xl text-green-600 mb-4">✅ Strengths</h3>
                  <ul className="space-y-2">
                    {feedback.pros.map((pro, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-start gap-2 text-[#301934]/80"
                      >
                        <span className="text-green-600 mt-1">•</span>
                        <span>{pro}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h3 className="text-2xl text-orange-600 mb-4">⚠️ Areas to Work On</h3>
                  <ul className="space-y-2">
                    {feedback.cons.map((con, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-start gap-2 text-[#301934]/80"
                      >
                        <span className="text-orange-600 mt-1">•</span>
                        <span>{con}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Improvement Zones */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl text-[#9D4EDD] mb-4">🎯 Improvement Action Plan</h3>
                <ul className="space-y-3">
                  {feedback.improvementZones.map((zone, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-3 p-4 bg-gradient-to-r from-purple-50 to-orange-50 rounded-lg"
                    >
                      <span className="text-2xl">{idx + 1}.</span>
                      <span className="text-[#301934]/80">{zone}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setFeedback(null);
                  setHasRecorded(false);
                  setRecordingTime(0);
                  setCustomTopic('');
                  setCustomParagraph('');
                }}
                className="interactive w-full px-8 py-4 bg-gradient-to-r from-[#FF7F00] to-[#9D4EDD] text-white rounded-xl text-lg"
              >
                Practice Again
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      )}

      {mode === 'active-listening' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-4xl text-[#301934]">Active Listening Practice</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setMode('menu');
                setIsListening(false);
                setUserAnswer('');
                setCurrentQuestion('');
              }}
              className="interactive px-4 py-2 bg-[#301934]/10 text-[#301934] rounded-lg"
            >
              ← Back to Menu
            </motion.button>
          </div>

          {!isListening && !currentQuestion && (
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
              <div className="text-6xl mb-4">👂</div>
              <h3 className="text-2xl text-[#301934] mb-4">Ready to Practice Listening?</h3>
              <p className="text-lg text-[#301934]/70 mb-8">
                You'll hear a passage read by AI. Listen carefully, then answer the question that follows.
                This exercise will help you improve your comprehension and retention skills.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startListeningExercise}
                className="interactive px-8 py-4 bg-gradient-to-r from-[#9D4EDD] to-[#663399] text-white rounded-xl text-lg"
              >
                Start Listening Exercise
              </motion.button>
            </div>
          )}

          {isListening && !currentQuestion && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="text-center mb-8">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-8xl mb-4"
                >
                  🔊
                </motion.div>
                <h3 className="text-2xl text-[#9D4EDD] mb-4">AI is Speaking...</h3>
                <p className="text-[#301934]/70">Listen carefully to the passage</p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-orange-50 p-8 rounded-xl">
                <p className="text-lg text-[#301934] leading-relaxed text-center italic">
                  "{currentExercise.audio}"
                </p>
              </div>

              <div className="mt-6 text-center text-sm text-[#301934]/50">
                Question will appear in a moment...
              </div>
            </motion.div>
          )}

          {currentQuestion && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="mb-6">
                <h3 className="text-2xl text-[#9D4EDD] mb-4">Question:</h3>
                <p className="text-lg text-[#301934] bg-gradient-to-br from-purple-50 to-orange-50 p-6 rounded-xl">
                  {currentQuestion}
                </p>
              </div>

              <div className="mb-6">
                <label className="block text-[#301934] mb-2">Your Answer:</label>
                <textarea
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Type your answer here..."
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#9D4EDD]/30 focus:border-[#9D4EDD] outline-none resize-none"
                />
              </div>

              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setIsListening(false);
                    setCurrentQuestion('');
                    setUserAnswer('');
                  }}
                  className="interactive px-6 py-3 bg-[#301934]/10 text-[#301934] rounded-lg"
                >
                  Try Another Exercise
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={submitListeningAnswer}
                  disabled={!userAnswer.trim()}
                  className="interactive flex-1 px-8 py-3 bg-gradient-to-r from-[#9D4EDD] to-[#663399] text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Answer
                </motion.button>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}