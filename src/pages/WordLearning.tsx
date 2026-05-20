import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Volume2, RotateCcw, CheckCircle2, XCircle, ChevronRight, BookOpen, Brain, Sparkles } from 'lucide-react';
import { useStore } from '../store/store';

export default function WordLearning() {
  const navigate = useNavigate();
  const { words, lessons, isLoggedIn } = useStore();
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState<boolean[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const lessonWords = words.filter(w => w.lesson_id === '5');
  const currentWord = lessonWords[currentWordIndex];

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    }
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn) return null;

  const handleCheckAnswer = () => {
    const isCorrect = userAnswer.toLowerCase().trim() === currentWord.meaning.toLowerCase().trim();
    setCorrectAnswers([...correctAnswers, isCorrect]);
    if (isCorrect) setScore(score + 1);
    setShowAnswer(true);
  };

  const handleNext = () => {
    if (currentWordIndex < lessonWords.length - 1) {
      setCurrentWordIndex(currentWordIndex + 1);
      setShowAnswer(false);
      setUserAnswer('');
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentWordIndex(0);
    setShowAnswer(false);
    setUserAnswer('');
    setScore(0);
    setCorrectAnswers([]);
    setIsCompleted(false);
  };

  const speakWord = () => {
    const utterance = new SpeechSynthesisUtterance(currentWord.word);
    utterance.lang = 'ja-JP';
    speechSynthesis.speak(utterance);
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Great Job!</h2>
          <p className="text-gray-500 mb-6">You've completed the word learning session</p>
          
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 mb-6">
            <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              {score}/{lessonWords.length}
            </div>
            <div className="text-gray-500">Words Correct</div>
            <div className="mt-4 flex justify-center gap-2">
              {correctAnswers.map((correct, index) => (
                <div key={index} className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  correct ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                }`}>
                  {correct ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                </div>
              ))}
            </div>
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
              onClick={() => navigate('/learn/grammar')}
              className="flex-1 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Brain className="w-5 h-5" />
              <span>Grammar</span>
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
            <h1 className="text-2xl font-bold text-gray-900">Word Learning</h1>
            <p className="text-gray-500">Learn new vocabulary and practice your skills</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-white rounded-xl px-4 py-2 shadow-sm">
              <span className="text-sm text-gray-500">Progress:</span>
              <span className="ml-2 font-semibold text-indigo-600">{currentWordIndex + 1}/{lessonWords.length}</span>
            </div>
            <div className="bg-green-100 rounded-xl px-4 py-2">
              <span className="text-sm text-green-600 font-semibold">Score: {score}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-8">
          <div className="text-center mb-8">
            <div className="text-6xl font-bold text-gray-900 mb-4">{currentWord.word}</div>
            <button
              onClick={speakWord}
              className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto hover:shadow-lg hover:shadow-indigo-200 transition-all"
            >
              <Volume2 className="w-8 h-8 text-white" />
            </button>
            <div className="text-gray-400 mt-2">{currentWord.pronunciation}</div>
          </div>

          {!showAnswer ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">What does this word mean?</label>
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleCheckAnswer()}
                className="w-full px-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 transition-all mb-4"
                placeholder="Enter the meaning..."
              />
              <button
                onClick={handleCheckAnswer}
                disabled={!userAnswer.trim()}
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Check Answer
              </button>
            </div>
          ) : (
            <div className="text-center">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 ${
                userAnswer.toLowerCase().trim() === currentWord.meaning.toLowerCase().trim()
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}>
                {userAnswer.toLowerCase().trim() === currentWord.meaning.toLowerCase().trim() ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="font-medium">Correct!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5" />
                    <span className="font-medium">Try Again!</span>
                  </>
                )}
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 mb-4">
                <div className="text-sm text-gray-500 mb-1">Meaning</div>
                <div className="text-2xl font-bold text-gray-900">{currentWord.meaning}</div>
                <div className="mt-4 text-sm text-gray-500">
                  Example: <span className="text-gray-700">{currentWord.example}</span>
                </div>
              </div>
              <button
                onClick={handleNext}
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2"
              >
                <span>{currentWordIndex < lessonWords.length - 1 ? 'Next Word' : 'Finish'}</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 grid grid-cols-4 gap-4">
          <button
            onClick={() => navigate('/learn/words')}
            className="bg-white rounded-xl p-4 shadow-sm border border-indigo-500 text-indigo-600 hover:bg-indigo-50 transition-all"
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
