import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Clock, BookOpen, ChevronRight, X } from 'lucide-react';
import { useStore } from '../store/store';
import { languages, levels } from '../data/mockData';

export default function Courses() {
  const navigate = useNavigate();
  const { getFilteredCourses, selectLanguage, selectLevel, setSearchQuery, selectedLanguage, selectedLevel, searchQuery } = useStore();
  const [showFilters, setShowFilters] = useState(false);

  const courses = getFilteredCourses();

  const handleLanguageSelect = (lang: string) => {
    selectLanguage(selectedLanguage === lang ? '' : lang);
  };

  const handleLevelSelect = (level: string) => {
    selectLevel(selectedLevel === level ? '' : level);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery((e.target as HTMLFormElement).search.value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Browse Courses</h1>
            <p className="text-gray-600">Find the perfect course to start your language learning journey</p>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-gray-200 shadow-sm hover:bg-gray-50 transition-colors"
          >
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        <form onSubmit={handleSearch} className="relative mb-6">
          <input
            type="text"
            name="search"
            defaultValue={searchQuery}
            placeholder="Search courses by name, language, or topic..."
            className="w-full pl-12 pr-4 py-4 bg-white rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        </form>

        <div className={`${showFilters ? 'block' : 'hidden'} lg:block mb-6`}>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex flex-col lg:flex-row gap-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Language</h3>
                <div className="flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageSelect(lang.code)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedLanguage === lang.code
                          ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-200'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {lang.flag} {lang.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="lg:border-l lg:border-gray-200 lg:pl-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Level</h3>
                <div className="flex flex-wrap gap-2">
                  {levels.map((level) => (
                    <button
                      key={level.value}
                      onClick={() => handleLevelSelect(level.value)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedLevel === level.value
                          ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-200'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {level.label}
                    </button>
                  ))}
                </div>
              </div>
              {(selectedLanguage || selectedLevel) && (
                <div className="flex items-center justify-end lg:self-start lg:ml-auto">
                  <button
                    onClick={() => {
                      selectLanguage('');
                      selectLevel('');
                    }}
                    className="flex items-center gap-1 px-4 py-2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    <span className="text-sm">Clear filters</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {courses.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-500">Try adjusting your filters or search query</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => {
              const lang = languages.find(l => l.code === course.language);
              const level = levels.find(l => l.value === course.level);
              return (
                <div
                  key={course.id}
                  className="bg-white rounded-2xl shadow-lg shadow-gray-200/50 overflow-hidden hover:shadow-xl transition-all cursor-pointer group"
                  onClick={() => navigate(`/courses/${course.id}`)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.cover_image}
                      alt={course.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">
                        {lang?.flag} {lang?.name}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        course.level === 'beginner' ? 'bg-green-100 text-green-700' :
                        course.level === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {level?.label}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{course.name}</h3>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{course.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {course.duration_hours}h
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          {course.lessons_count} lessons
                        </span>
                      </div>
                      <button className="flex items-center gap-1 text-indigo-600 font-medium hover:text-indigo-700 transition-colors">
                        <span>View</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
