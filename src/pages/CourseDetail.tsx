import { useParams, useNavigate } from 'react-router-dom';
import { Clock, BookOpen, ChevronRight, Play, CheckCircle2, Lock, Unlock, User } from 'lucide-react';
import { useStore } from '../store/store';
import { languages, levels } from '../data/mockData';
import { useEffect, useState } from 'react';

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, getLessonsByCourse, getProgressByCourse, isLoggedIn, updateProgress } = useStore();
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);

  const course = courses.find(c => c.id === id);
  const lessons = getLessonsByCourse(id || '');
  const progress = getProgressByCourse(id || '');

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Course not found</h1>
          <button onClick={() => navigate('/courses')} className="text-indigo-600 hover:underline">
            Go back to courses
          </button>
        </div>
      </div>
    );
  }

  const lang = languages.find(l => l.code === course.language);
  const level = levels.find(l => l.value === course.level);

  const handleStartLesson = (lessonId: string) => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    setSelectedLesson(lessonId);
    updateProgress(course.id, lessonId);
    navigate('/learn/words');
  };

  const getLessonStatus = (lessonOrder: number) => {
    if (!progress) return 'locked';
    if (progress.completed_lessons >= lessonOrder) return 'completed';
    if (progress.completed_lessons + 1 === lessonOrder) return 'available';
    return 'locked';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16">
      <div className="relative">
        <div className="h-64 bg-gradient-to-br from-indigo-600 to-purple-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col lg:flex-row gap-8 items-end lg:items-center">
              <div>
                <div className="flex gap-2 mb-4">
                  <span className="px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                    {lang?.flag} {lang?.name}
                  </span>
                  <span className={`px-4 py-1 rounded-full text-sm font-medium ${
                    course.level === 'beginner' ? 'bg-green-400 text-green-900' :
                    course.level === 'intermediate' ? 'bg-yellow-400 text-yellow-900' :
                    'bg-red-400 text-red-900'
                  }`}>
                    {level?.label}
                  </span>
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">{course.name}</h1>
                <p className="text-white/80">{course.description}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-white/20 rounded-xl px-6 py-3 text-center">
                  <div className="text-2xl font-bold text-white">{course.duration_hours}h</div>
                  <div className="text-sm text-white/80">Total Duration</div>
                </div>
                <div className="bg-white/20 rounded-xl px-6 py-3 text-center">
                  <div className="text-2xl font-bold text-white">{lessons.length}</div>
                  <div className="text-sm text-white/80">Lessons</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative">
          <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-8">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Course Overview</h2>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Duration</div>
                        <div className="text-sm text-gray-500">{course.duration_hours} hours</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                        <BookOpen className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Lessons</div>
                        <div className="text-sm text-gray-500">{lessons.length} lessons</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Level</div>
                        <div className="text-sm text-gray-500">{level?.label} ({level?.description})</div>
                      </div>
                    </div>
                  </div>

                  {isLoggedIn && (
                    <button
                      onClick={() => {
                        const firstLesson = lessons[0];
                        if (firstLesson) {
                          handleStartLesson(firstLesson.id);
                        }
                      }}
                      className="w-full mt-6 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2"
                    >
                      <Play className="w-5 h-5" />
                      <span>Start Learning</span>
                    </button>
                  )}
                  {!isLoggedIn && (
                    <button
                      onClick={() => navigate('/login')}
                      className="w-full mt-6 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2"
                    >
                      <span>Login to Start</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Course Curriculum</h2>
                  {progress && (
                    <div className="text-sm text-gray-500">
                      Progress: {progress.progress_percent}% ({progress.completed_lessons}/{progress.total_lessons} lessons)
                    </div>
                  )}
                </div>

                {progress && (
                  <div className="mb-6">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-500"
                        style={{ width: `${progress.progress_percent}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  {lessons.map((lesson, index) => {
                    const status = getLessonStatus(index + 1);
                    return (
                      <div
                        key={lesson.id}
                        className={`bg-gray-50 rounded-xl p-4 transition-all ${
                          selectedLesson === lesson.id ? 'ring-2 ring-indigo-500' : ''
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            status === 'completed' ? 'bg-green-100 text-green-600' :
                            status === 'available' ? 'bg-indigo-100 text-indigo-600' :
                            'bg-gray-200 text-gray-400'
                          }`}>
                            {status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> :
                             status === 'available' ? <Unlock className="w-5 h-5" /> :
                             <Lock className="w-5 h-5" />}
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{lesson.title}</div>
                            <div className="text-sm text-gray-500">{lesson.content}</div>
                          </div>
                          {status !== 'locked' && isLoggedIn && (
                            <button
                              onClick={() => handleStartLesson(lesson.id)}
                              className="flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all"
                            >
                              <span>Start</span>
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          )}
                          {status !== 'locked' && !isLoggedIn && (
                            <button
                              onClick={() => navigate('/login')}
                              className="flex items-center gap-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition-all"
                            >
                              <span>Login</span>
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
