export interface User {
  id: string;
  email: string;
  username: string;
  avatar_url: string;
  created_at: string;
  learning_language: string;
  level: string;
  total_studied_hours: number;
  streak: number;
}

export interface Course {
  id: string;
  name: string;
  language: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  duration_hours: number;
  cover_image: string;
  lessons_count: number;
}

export interface Lesson {
  id: string;
  course_id: string;
  order: number;
  title: string;
  content: string;
}

export interface Word {
  id: string;
  lesson_id: string;
  word: string;
  meaning: string;
  pronunciation: string;
  example: string;
}

export interface GrammarItem {
  id: string;
  lesson_id: string;
  topic: string;
  explanation: string;
  example: string;
}

export interface SpeakingTask {
  id: string;
  lesson_id: string;
  sentence: string;
}

export interface ListeningTask {
  id: string;
  lesson_id: string;
  transcript: string;
  questions: { question: string; options: string[]; answer: number }[];
}

export interface CourseProgress {
  user_id: string;
  course_id: string;
  last_lesson_id: string | null;
  completed_lessons: number;
  total_lessons: number;
  progress_percent: number;
  last_accessed: string;
}

export interface Achievement {
  id: string;
  user_id: string;
  achievement_id: string;
  name: string;
  description: string;
  unlocked_at: string;
}

export interface Post {
  id: string;
  user_id: string;
  username: string;
  avatar_url: string;
  title: string;
  content: string;
  created_at: string;
  likes_count: number;
  comments_count: number;
  liked: boolean;
}

export const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸', color: 'from-blue-500 to-cyan-500' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵', color: 'from-red-500 to-orange-500' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷', color: 'from-indigo-500 to-purple-500' },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳', color: 'from-yellow-500 to-red-500' },
];

export const levels = [
  { value: 'beginner', label: 'Beginner', description: 'Start from scratch' },
  { value: 'intermediate', label: 'Intermediate', description: 'Basic conversation' },
  { value: 'advanced', label: 'Advanced', description: 'Fluent proficiency' },
];

export const mockUser: User = {
  id: '1',
  email: 'user@example.com',
  username: 'LanguageLearner',
  avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1',
  created_at: '2024-01-01',
  learning_language: 'ja',
  level: 'beginner',
  total_studied_hours: 42,
  streak: 7,
};

export const mockCourses: Course[] = [
  {
    id: '1',
    name: 'English Basics',
    language: 'en',
    level: 'beginner',
    description: 'Learn essential English vocabulary and grammar for everyday conversations.',
    duration_hours: 20,
    cover_image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=english%20language%20learning%20concept%20with%20books%20and%20world%20map&image_size=landscape_16_9',
    lessons_count: 24,
  },
  {
    id: '2',
    name: 'Japanese Starter',
    language: 'ja',
    level: 'beginner',
    description: 'Master Hiragana and Katakana, plus basic Japanese phrases.',
    duration_hours: 15,
    cover_image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=japanese%20language%20learning%20with%20kanji%20characters&image_size=landscape_16_9',
    lessons_count: 18,
  },
  {
    id: '3',
    name: 'Korean Foundation',
    language: 'ko',
    level: 'beginner',
    description: 'Learn Hangul and essential Korean vocabulary for beginners.',
    duration_hours: 18,
    cover_image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=korean%20language%20learning%20with%20hangul%20letters&image_size=landscape_16_9',
    lessons_count: 20,
  },
  {
    id: '4',
    name: 'English Intermediate',
    language: 'en',
    level: 'intermediate',
    description: 'Build on your basics with more complex grammar and conversation skills.',
    duration_hours: 30,
    cover_image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=intermediate%20english%20learning%20conversation%20practice&image_size=landscape_16_9',
    lessons_count: 36,
  },
  {
    id: '5',
    name: 'Japanese Conversation',
    language: 'ja',
    level: 'intermediate',
    description: 'Develop conversational skills and learn more advanced grammar.',
    duration_hours: 25,
    cover_image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=japanese%20conversation%20practice%20cultural%20context&image_size=landscape_16_9',
    lessons_count: 30,
  },
  {
    id: '6',
    name: 'Korean Conversation',
    language: 'ko',
    level: 'intermediate',
    description: 'Improve your Korean conversation skills for daily life.',
    duration_hours: 28,
    cover_image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=korean%20conversation%20practice%20k-pop%20culture&image_size=landscape_16_9',
    lessons_count: 32,
  },
];

export const mockLessons: Lesson[] = [
  { id: '1', course_id: '2', order: 1, title: 'Introduction to Hiragana', content: 'Learn the basic Japanese phonetic alphabet' },
  { id: '2', course_id: '2', order: 2, title: 'Hiragana Part 1', content: 'Characters: あ, い, う, え, お and more' },
  { id: '3', course_id: '2', order: 3, title: 'Hiragana Part 2', content: 'Characters: か, き, く, け, こ and more' },
  { id: '4', course_id: '2', order: 4, title: 'Introduction to Katakana', content: 'Learn the second Japanese phonetic alphabet' },
  { id: '5', course_id: '2', order: 5, title: 'Basic Greetings', content: 'Learn common Japanese greetings and phrases' },
  { id: '6', course_id: '2', order: 6, title: 'Numbers 1-10', content: 'Learn how to count in Japanese' },
];

export const mockWords: Word[] = [
  { id: '1', lesson_id: '5', word: 'こんにちは', meaning: 'Hello', pronunciation: 'konnichiwa', example: 'こんにちは、元気ですか？' },
  { id: '2', lesson_id: '5', word: 'ありがとう', meaning: 'Thank you', pronunciation: 'arigatou', example: 'ありがとうございます' },
  { id: '3', lesson_id: '5', word: 'さようなら', meaning: 'Goodbye', pronunciation: 'sayounara', example: 'さようなら、また明日' },
  { id: '4', lesson_id: '6', word: 'いち', meaning: 'One', pronunciation: 'ichi', example: 'いち、に、さん...' },
  { id: '5', lesson_id: '6', word: 'に', meaning: 'Two', pronunciation: 'ni', example: 'りんごがにこあります' },
  { id: '6', lesson_id: '6', word: 'さん', meaning: 'Three', pronunciation: 'san', example: 'さんびきのねこ' },
  { id: '7', lesson_id: '5', word: 'はい', meaning: 'Yes', pronunciation: 'hai', example: 'はい、わかりました' },
  { id: '8', lesson_id: '5', word: 'いいえ', meaning: 'No', pronunciation: 'iie', example: 'いいえ、ちがいます' },
];

export const mockGrammarItems: GrammarItem[] = [
  {
    id: '1',
    lesson_id: '5',
    topic: 'Polite Form',
    explanation: 'Japanese has different levels of politeness. The -masu form is the basic polite form of verbs.',
    example: '食べる → 食べます (taberu → tabemasu)',
  },
  {
    id: '2',
    lesson_id: '5',
    topic: 'Desu',
    explanation: 'Desu is the copula verb meaning "to be". It is used to state facts.',
    example: '私は学生です (Watashi wa gakusei desu)',
  },
];

export const mockSpeakingTasks: SpeakingTask[] = [
  { id: '1', lesson_id: '5', sentence: 'こんにちは、私は留学生です。' },
  { id: '2', lesson_id: '5', sentence: 'ありがとうございます。' },
  { id: '3', lesson_id: '5', sentence: 'すみません、トイレはどこですか？' },
];

export const mockListeningTasks: ListeningTask[] = [
  {
    id: '1',
    lesson_id: '5',
    transcript: 'A: こんにちは！元気ですか？ B: はい、元気です。ありがとう。',
    questions: [
      { question: 'What did person B say?', options: ['I am fine, thank you', 'Hello', 'Goodbye', 'Excuse me'], answer: 0 },
      { question: 'Who is speaking first?', options: ['Person A', 'Person B', 'Person C', 'Unknown'], answer: 0 },
    ],
  },
];

export const mockProgress: CourseProgress[] = [
  { user_id: '1', course_id: '2', last_lesson_id: '3', completed_lessons: 3, total_lessons: 6, progress_percent: 50, last_accessed: '2024-01-15' },
  { user_id: '1', course_id: '1', last_lesson_id: '5', completed_lessons: 5, total_lessons: 24, progress_percent: 21, last_accessed: '2024-01-14' },
];

export const mockAchievements: Achievement[] = [
  { id: '1', user_id: '1', achievement_id: 'first_lesson', name: 'First Step', description: 'Complete your first lesson', unlocked_at: '2024-01-01' },
  { id: '2', user_id: '1', achievement_id: 'streak_7', name: 'Week Streak', description: 'Study for 7 consecutive days', unlocked_at: '2024-01-08' },
  { id: '3', user_id: '1', achievement_id: 'word_master_50', name: 'Word Collector', description: 'Learn 50 words', unlocked_at: '2024-01-10' },
];

export const mockPosts: Post[] = [
  {
    id: '1',
    user_id: '2',
    username: 'JapanLover',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2',
    title: 'My Japanese Learning Journey',
    content: 'I started learning Japanese 3 months ago and I can now read Hiragana and Katakana! It\'s challenging but rewarding.',
    created_at: '2024-01-15',
    likes_count: 24,
    comments_count: 8,
    liked: false,
  },
  {
    id: '2',
    user_id: '3',
    username: 'KPopFan',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3',
    title: 'Tips for Learning Korean',
    content: 'Watching K-dramas with subtitles really helped me improve my listening skills!',
    created_at: '2024-01-14',
    likes_count: 45,
    comments_count: 12,
    liked: true,
  },
  {
    id: '3',
    user_id: '4',
    username: 'Polyglot',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=4',
    title: 'How I learned 3 languages',
    content: 'Consistency is key! I study 30 minutes every day, and it adds up.',
    created_at: '2024-01-13',
    likes_count: 89,
    comments_count: 23,
    liked: false,
  },
];
