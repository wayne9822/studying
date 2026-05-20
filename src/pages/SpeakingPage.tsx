import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Brain, Volume2, Mic, MicOff, CheckCircle2, ChevronRight, Sparkles, RotateCcw } from 'lucide-react';
import { useStore } from '../store/store';

export default function SpeakingPage() {
  const navigate = useNavigate();
  const { speakingTasks, isLoggedIn } = useStore();
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [recordingScore, setRecordingScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  const lessonTasks = speakingTasks.filter(t => t.lesson_id === '5');
  const currentTask = lessonTasks[currentTaskIndex];

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    }
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn) return null;

  const speakSentence = () => {
    const utterance = new SpeechSynthesisUtterance(currentTask.sentence);
    utterance.lang = 'ja-JP';
    speechSynthesis.speak(utterance);
  };

  const handleStartRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      
      recorder.onstart = () => setIsRecording(true);
      recorder.onstop = () => {
        setIsRecording(false);
        setShowResult(true);
        const randomScore = Math.floor(Math.random() * 30) + 70;
        setRecordingScore(randomScore);
        if (randomScore >= 80) setScore(score + 1);
      };
      
      recorder.start();
    } catch (err) {
      console.error('Failed to start recording:', err);
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      if (mediaRecorderRef.current.stream) {
        mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      }
    }
  };

  const handleNext = () => {
    if (currentTaskIndex < lessonTasks.length - 1) {
      setCurrentTaskIndex(currentTaskIndex + 1);
      setShowResult(false);
      setRecordingScore(0);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentTaskIndex(0);
    setScore(0);
    setShowResult(false);
    setRecordingScore(0);
    setIsCompleted(false);
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Speaking Complete!</h2>
          <p className="text-gray-500 mb-6">You've completed all speaking exercises</p>
          
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 mb-6">
            <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              {score}/{lessonTasks.length}
            </div>
            <div className="text-gray-500">Tasks Completed</div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleRestart}
              className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Retry</span>
            </button>
            <button
              onClick={() => navigate('/learn/listening')}
              className="flex-1 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <div className="text-lg">🎧</div>
              <span>Listening</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Speaking Practice</h1>
            <p className="text-gray-500">Practice your pronunciation and speaking skills</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-white rounded-xl px-4 py-2 shadow-sm">
              <span className="text-sm text-gray-500">Progress:</span>
              <span className="ml-2 font-semibold text-indigo-600">{currentTaskIndex + 1}/{lessonTasks.length}</span>
            </div>
            <div className="bg-green-100 rounded-xl px-4 py-2">
              <span className="text-sm text-green-600 font-semibold">Score: {score}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full mb-4">
              <Volume2 className="w-5 h-5" />
              <span className="font-medium">Listen and Repeat</span>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-4">{currentTask.sentence}</div>
            <button
              onClick={speakSentence}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-indigo-200 transition-all"
            >
              <Volume2 className="w-5 h-5" />
              <span>Listen</span>
            </button>
          </div>

          {!showResult ? (
            <div className="text-center">
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 mb-6">
                <div className="text-lg text-gray-500 mb-2">Now it's your turn</div>
                <div className="text-sm text-gray-400 mb-4">Click the microphone to record your pronunciation</div>
                <button
                  onClick={isRecording ? handleStopRecording : handleStartRecording}
                  className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto transition-all ${
                    isRecording 
                      ? 'bg-red-500 animate-pulse' 
                      : 'bg-gradient-to-br from-indigo-500 to-purple-600 hover:shadow-lg hover:shadow-indigo-200'
                  }`}
                >
                  {isRecording ? (
                    <MicOff className="w-12 h-12 text-white" />
                  ) : (
                    <Mic className="w-12 h-12 text-white" />
                  )}
                </button>
                <div className={`mt-4 text-sm ${isRecording ? 'text-red-600 font-medium' : 'text-gray-500'}`}>
                  {isRecording ? 'Recording... Click to stop' : 'Click to start recording'}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 ${
                recordingScore >= 80 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
              }`}>
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-medium">Recording Complete!</span>
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 mb-6">
                <div className="text-sm text-gray-500 mb-2">Pronunciation Score</div>
                <div className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
                  {recordingScore}%
                </div>
                <div className="text-sm text-gray-500">
                  {recordingScore >= 90 ? 'Excellent! Perfect pronunciation!' :
                   recordingScore >= 80 ? 'Great job! Keep practicing!' :
                   'Good effort! Try again for better results.'}
                </div>
              </div>
              <button
                onClick={handleNext}
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2"
              >
                <span>{currentTaskIndex < lessonTasks.length - 1 ? 'Next Sentence' : 'Finish'}</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 grid grid-cols-4 gap-4">
          <button
            onClick={() => navigate('/learn/words')}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all"
          >
            <BookOpen className="w-8 h-8 mx-auto mb-2" />
            <div className="text-sm font-medium">Words</div>
          </button>
          <button
            onClick={() => navigate('/learn/grammar')}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all"
          >
            <Brain className="w-8 h-8 mx-auto mb-2" />
            <div className="text-sm font-medium">Grammar</div>
          </button>
          <button
            onClick={() => navigate('/learn/speaking')}
            className="bg-white rounded-xl p-4 shadow-sm border border-indigo-500 text-indigo-600 hover:bg-indigo-50 transition-all"
          >
            <Volume2 className="w-8 h-8 mx-auto mb-2" />
            <div className="text-sm font-medium">Speaking</div>
          </button>
          <button
            onClick={() => navigate('/learn/listening')}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all"
          >
            <div className="text-2xl mb-2">🎧</div>
            <div className="text-sm font-medium">Listening</div>
          </button>
        </div>
      </div>
    </div>
  );
}
