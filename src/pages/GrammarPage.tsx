import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Brain, Volume2, CheckCircle2, XCircle, ChevronRight, Sparkles, RotateCcw } from 'lucide-react';
import { useStore } from '../store/store';

export default function GrammarPage() {
  const navigate = useNavigate();
  const { grammarItems, isLoggedIn } = useStore();
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [completedItems, setCompletedItems] = useState<boolean[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const lessonGrammar = grammarItems.filter(g => g.lesson_id === '5');
  const currentItem = lessonGrammar[currentItemIndex];

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    }
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn) return null;

  const handleShowExplanation = () => {
    setShowExplanation(true);
    setCompletedItems([...completedItems, true]);
  };

  const handleNext = () => {
    if (currentItemIndex < lessonGrammar.length - 1) {
      setCurrentItemIndex(currentItemIndex + 1);
      setShowExplanation(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentItemIndex(0);
    setShowExplanation(false);
    setCompletedItems([]);
    setIsCompleted(false);
  };

  const speakExample = () => {
    const utterance = new SpeechSynthesisUtterance(currentItem.example);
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
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Grammar Master!</h2>
          <p className="text-gray-500 mb-6">You've completed all grammar lessons</p>
          
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 mb-6">
            <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              {lessonGrammar.length}/{lessonGrammar.length}
            </div>
            <div className="text-gray-500">Lessons Completed</div>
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
              onClick={() => navigate('/learn/speaking')}
              className="flex-1 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Volume2 className="w-5 h-5" />
              <span>Speaking</span>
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
            <h1 className="text-2xl font-bold text-gray-900">Grammar Practice</h1>
            <p className="text-gray-500">Learn and practice grammar rules</p>
          </div>
          <div className="bg-white rounded-xl px-4 py-2 shadow-sm">
            <span className="text-sm text-gray-500">Progress:</span>
            <span className="ml-2 font-semibold text-indigo-600">{currentItemIndex + 1}/{lessonGrammar.length}</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full mb-4">
              <Brain className="w-5 h-5" />
              <span className="font-medium">Grammar Topic</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentItem.topic}</h2>
          </div>

          {!showExplanation ? (
            <div className="text-center">
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 mb-6">
                <div className="text-lg text-gray-500 mb-4">Example Sentence</div>
                <div className="text-2xl font-bold text-gray-900 mb-4">{currentItem.example}</div>
                <button
                  onClick={speakExample}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all"
                >
                  <Volume2 className="w-5 h-5 text-indigo-600" />
                  <span className="text-indigo-600 font-medium">Listen</span>
                </button>
              </div>
              <button
                onClick={handleShowExplanation}
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-200 transition-all"
              >
                Show Explanation
              </button>
            </div>
          ) : (
            <div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-green-700">Explanation</span>
                </div>
                <p className="text-gray-700 leading-relaxed">{currentItem.explanation}</p>
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 mb-6">
                <div className="text-sm text-gray-500 mb-2">Example</div>
                <div className="text-xl font-semibold text-gray-900">{currentItem.example}</div>
                <button
                  onClick={speakExample}
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all"
                >
                  <Volume2 className="w-5 h-5 text-indigo-600" />
                  <span className="text-indigo-600 font-medium">Listen</span>
                </button>
              </div>
              <button
                onClick={handleNext}
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2"
              >
                <span>{currentItemIndex < lessonGrammar.length - 1 ? 'Next Topic' : 'Finish'}</span>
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
            className="bg-white rounded-xl p-4 shadow-sm border border-indigo-500 text-indigo-600 hover:bg-indigo-50 transition-all"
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
