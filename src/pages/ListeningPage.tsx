import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Brain, Volume2, CheckCircle2, XCircle, ChevronRight, Sparkles, RotateCcw, Eye, EyeOff } from 'lucide-react';
import { useStore } from '../store/store';

export default function ListeningPage() {
  const navigate = useNavigate();
  const { listeningTasks, isLoggedIn } = useStore();
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const lessonTasks = listeningTasks.filter(t => t.lesson_id === '5');
  const currentTask = lessonTasks[currentTaskIndex];
  const currentQuestion = currentTask?.questions[currentQuestionIndex];

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    }
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn || !currentTask || !currentQuestion) return null;

  const handleSelectAnswer = (index: number) => {
    if (!showAnswer) {
      setSelectedAnswer(index);
    }
  };

  const handleCheckAnswer = () => {
    setShowAnswer(true);
    if (selectedAnswer === currentQuestion.answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < currentTask.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowAnswer(false);
    } else if (currentTaskIndex < lessonTasks.length - 1) {
      setCurrentTaskIndex(currentTaskIndex + 1);
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setShowAnswer(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentTaskIndex(0);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowAnswer(false);
    setScore(0);
    setIsCompleted(false);
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Listening Complete!</h2>
          <p className="text-gray-500 mb-6">You've completed all listening exercises</p>
          
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 mb-6">
            <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              {score}/{lessonTasks.reduce((acc, t) => acc + t.questions.length, 0)}
            </div>
            <div className="text-gray-500">Questions Correct</div>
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
              onClick={() => navigate('/progress')}
              className="flex-1 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>View Progress</span>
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
            <h1 className="text-2xl font-bold text-gray-900">Listening Practice</h1>
            <p className="text-gray-500">Improve your listening comprehension</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-white rounded-xl px-4 py-2 shadow-sm">
              <span className="text-sm text-gray-500">Task:</span>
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
              <span className="font-medium">Listening Exercise</span>
            </div>
            <button
              onClick={() => setShowTranscript(!showTranscript)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all mb-4"
            >
              {showTranscript ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              <span className="font-medium">{showTranscript ? 'Hide Transcript' : 'Show Transcript'}</span>
            </button>
            {showTranscript && (
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 mb-4">
                <div className="text-gray-700">{currentTask.transcript}</div>
              </div>
            )}
          </div>

          <div className="mb-6">
            <div className="text-lg font-medium text-gray-900 mb-4">
              Question {currentQuestionIndex + 1} of {currentTask.questions.length}
            </div>
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 mb-6">
              <div className="text-xl font-semibold text-gray-900">{currentQuestion.question}</div>
            </div>

            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  disabled={showAnswer}
                  className={`w-full p-4 rounded-xl text-left transition-all ${
                    showAnswer
                      ? index === currentQuestion.answer
                        ? 'bg-green-100 border-2 border-green-500 text-green-700'
                        : selectedAnswer === index
                          ? 'bg-red-100 border-2 border-red-500 text-red-700'
                          : 'bg-gray-50 border-2 border-gray-200 text-gray-600'
                      : selectedAnswer === index
                        ? 'bg-indigo-100 border-2 border-indigo-500 text-indigo-700'
                        : 'bg-gray-50 border-2 border-gray-200 text-gray-700 hover:bg-indigo-50 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                      showAnswer
                        ? index === currentQuestion.answer
                          ? 'bg-green-500 text-white'
                          : selectedAnswer === index
                            ? 'bg-red-500 text-white'
                            : 'bg-gray-200 text-gray-600'
                        : selectedAnswer === index
                          ? 'bg-indigo-500 text-white'
                          : 'bg-gray-200 text-gray-600'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{option}</span>
                    {showAnswer && index === currentQuestion.answer && (
                      <CheckCircle2 className="w-5 h-5 text-green-500 ml-auto" />
                    )}
                    {showAnswer && selectedAnswer === index && index !== currentQuestion.answer && (
                      <XCircle className="w-5 h-5 text-red-500 ml-auto" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {!showAnswer ? (
            <button
              onClick={handleCheckAnswer}
              disabled={selectedAnswer === null}
              className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2"
            >
              <span>{currentQuestionIndex < currentTask.questions.length - 1 ? 'Next Question' : currentTaskIndex < lessonTasks.length - 1 ? 'Next Task' : 'Finish'}</span>
              <ChevronRight className="w-5 h-5" />
            </button>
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
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all"
          >
            <Volume2 className="w-8 h-8 mx-auto mb-2" />
            <div className="text-sm font-medium">Speaking</div>
          </button>
          <button
            onClick={() => navigate('/learn/listening')}
            className="bg-white rounded-xl p-4 shadow-sm border border-indigo-500 text-indigo-600 hover:bg-indigo-50 transition-all"
          >
            <div className="text-2xl mb-2">🎧</div>
            <div className="text-sm font-medium">Listening</div>
          </button>
        </div>
      </div>
    </div>
  );
}
