import { create } from 'zustand';
import { mockUser, mockCourses, mockLessons, mockWords, mockGrammarItems, mockSpeakingTasks, mockListeningTasks, mockProgress, mockAchievements, mockPosts, type User, type Course, type Lesson, type Word, type GrammarItem, type SpeakingTask, type ListeningTask, type CourseProgress, type Achievement, type Post } from '../data/mockData';

interface AppState {
  user: User | null;
  isLoggedIn: boolean;
  courses: Course[];
  lessons: Lesson[];
  words: Word[];
  grammarItems: GrammarItem[];
  speakingTasks: SpeakingTask[];
  listeningTasks: ListeningTask[];
  progress: CourseProgress[];
  achievements: Achievement[];
  posts: Post[];
  selectedLanguage: string;
  selectedLevel: string;
  searchQuery: string;

  login: (email: string, password: string) => void;
  logout: () => void;
  register: (email: string, username: string, password: string) => void;
  selectLanguage: (language: string) => void;
  selectLevel: (level: string) => void;
  setSearchQuery: (query: string) => void;
  getFilteredCourses: () => Course[];
  getLessonsByCourse: (courseId: string) => Lesson[];
  getWordsByLesson: (lessonId: string) => Word[];
  getGrammarByLesson: (lessonId: string) => GrammarItem[];
  getSpeakingTasksByLesson: (lessonId: string) => SpeakingTask[];
  getListeningTasksByLesson: (lessonId: string) => ListeningTask[];
  getProgressByCourse: (courseId: string) => CourseProgress | undefined;
  updateProgress: (courseId: string, lessonId: string) => void;
  toggleLikePost: (postId: string) => void;
}

export const useStore = create<AppState>((set, get) => ({
  user: null,
  isLoggedIn: false,
  courses: mockCourses,
  lessons: mockLessons,
  words: mockWords,
  grammarItems: mockGrammarItems,
  speakingTasks: mockSpeakingTasks,
  listeningTasks: mockListeningTasks,
  progress: mockProgress,
  achievements: mockAchievements,
  posts: mockPosts,
  selectedLanguage: '',
  selectedLevel: '',
  searchQuery: '',

  login: (email: string, password: string) => {
    if (email && password) {
      set({ user: mockUser, isLoggedIn: true });
    }
  },

  logout: () => {
    set({ user: null, isLoggedIn: false });
  },

  register: (email: string, username: string, password: string) => {
    if (email && username && password) {
      set({ user: { ...mockUser, email, username }, isLoggedIn: true });
    }
  },

  selectLanguage: (language: string) => {
    set({ selectedLanguage: language });
  },

  selectLevel: (level: string) => {
    set({ selectedLevel: level });
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  getFilteredCourses: () => {
    const { courses, selectedLanguage, selectedLevel, searchQuery } = get();
    return courses.filter(course => {
      const matchesLanguage = !selectedLanguage || course.language === selectedLanguage;
      const matchesLevel = !selectedLevel || course.level === selectedLevel;
      const matchesSearch = !searchQuery || 
        course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesLanguage && matchesLevel && matchesSearch;
    });
  },

  getLessonsByCourse: (courseId: string) => {
    return get().lessons.filter(lesson => lesson.course_id === courseId).sort((a, b) => a.order - b.order);
  },

  getWordsByLesson: (lessonId: string) => {
    return get().words.filter(word => word.lesson_id === lessonId);
  },

  getGrammarByLesson: (lessonId: string) => {
    return get().grammarItems.filter(item => item.lesson_id === lessonId);
  },

  getSpeakingTasksByLesson: (lessonId: string) => {
    return get().speakingTasks.filter(task => task.lesson_id === lessonId);
  },

  getListeningTasksByLesson: (lessonId: string) => {
    return get().listeningTasks.filter(task => task.lesson_id === lessonId);
  },

  getProgressByCourse: (courseId: string) => {
    const { progress, user } = get();
    if (!user) return undefined;
    return progress.find(p => p.user_id === user.id && p.course_id === courseId);
  },

  updateProgress: (courseId: string, lessonId: string) => {
    const { progress, user, lessons } = get();
    if (!user) return;

    const courseLessons = lessons.filter(l => l.course_id === courseId);
    const currentProgress = progress.find(p => p.user_id === user.id && p.course_id === courseId);
    
    let newCompletedLessons = 1;
    if (currentProgress) {
      newCompletedLessons = currentProgress.completed_lessons + 1;
    }

    const newProgress = {
      user_id: user.id,
      course_id: courseId,
      last_lesson_id: lessonId,
      completed_lessons: newCompletedLessons,
      total_lessons: courseLessons.length,
      progress_percent: Math.round((newCompletedLessons / courseLessons.length) * 100),
      last_accessed: new Date().toISOString().split('T')[0],
    };

    set(state => ({
      progress: state.progress.map(p => 
        p.user_id === user.id && p.course_id === courseId ? newProgress : p
      )
    }));
  },

  toggleLikePost: (postId: string) => {
    set(state => ({
      posts: state.posts.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            liked: !post.liked,
            likes_count: post.liked ? post.likes_count - 1 : post.likes_count + 1,
          };
        }
        return post;
      })
    }));
  },
}));
