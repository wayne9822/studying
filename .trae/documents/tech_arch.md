## 1. Architecture Design

```mermaid
graph TB
    subgraph Frontend
        A[React Components] --> B[React Router]
        B --> C[Zustand Store]
        C --> D[Supabase Client]
    end
    
    subgraph Backend
        D --> E[Supabase Auth]
        D --> F[PostgreSQL Database]
        D --> G[Supabase Storage]
    end
    
    subgraph External Services
        H[Google Speech API]
        I[Text-to-Speech API]
    end
    
    A --> H
    A --> I
```

## 2. Technology Description
- **Frontend**: React@18 + TypeScript + TailwindCSS@3 + Vite
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Backend**: Supabase (Authentication, Database, Storage)
- **Icons**: Lucide React
- **Charts**: Recharts

## 3. Route Definitions
| Route | Purpose | Component |
|-------|---------|-----------|
| / | 首页 | HomePage |
| /courses | 课程中心 | CoursesPage |
| /courses/:id | 课程详情 | CourseDetailPage |
| /learn/words | 单词记忆 | WordLearningPage |
| /learn/grammar | 语法练习 | GrammarPage |
| /learn/speaking | 口语跟读 | SpeakingPage |
| /learn/listening | 听力训练 | ListeningPage |
| /progress | 学习进度 | ProgressPage |
| /community | 社区 | CommunityPage |
| /profile | 个人中心 | ProfilePage |
| /login | 登录 | LoginPage |
| /register | 注册 | RegisterPage |

## 4. API Definitions

### 4.1 Auth APIs
- POST /api/auth/signup - 用户注册
- POST /api/auth/signin - 用户登录
- POST /api/auth/signout - 用户退出
- GET /api/auth/user - 获取当前用户

### 4.2 Course APIs
- GET /api/courses - 获取课程列表
- GET /api/courses/:id - 获取课程详情
- GET /api/courses/:id/lessons - 获取课程章节

### 4.3 Learning APIs
- POST /api/learning/progress - 更新学习进度
- GET /api/learning/progress - 获取学习进度
- POST /api/learning/achievements - 解锁成就

### 4.4 Community APIs
- GET /api/community/posts - 获取帖子列表
- POST /api/community/posts - 创建帖子
- POST /api/community/posts/:id/like - 点赞帖子
- POST /api/community/posts/:id/comment - 评论帖子

## 5. Data Model

### 5.1 ER Diagram

```mermaid
erDiagram
    USERS ||--o{ COURSE_PROGRESS : "has"
    USERS ||--o{ ACHIEVEMENTS : "earns"
    USERS ||--o{ POSTS : "creates"
    USERS ||--o{ COMMENTS : "writes"
    USERS ||--o{ LIKES : "gives"
    
    COURSES ||--o{ LESSONS : "contains"
    COURSES ||--o{ COURSE_PROGRESS : "tracks"
    
    LESSONS ||--|{ WORDS : "includes"
    LESSONS ||--|{ GRAMMAR_ITEMS : "includes"
    LESSONS ||--|{ SPEAKING_TASKS : "includes"
    LESSONS ||--|{ LISTENING_TASKS : "includes"
    
    POSTS ||--o{ COMMENTS : "has"
    POSTS ||--o{ LIKES : "has"

    USERS {
        uuid id PK
        text email
        text username
        text avatar_url
        timestamp created_at
    }
    
    COURSES {
        uuid id PK
        text name
        text language
        text level
        text description
        int duration_hours
        text cover_image
    }
    
    LESSONS {
        uuid id PK
        uuid course_id FK
        int order
        text title
        text content
    }
    
    WORDS {
        uuid id PK
        uuid lesson_id FK
        text word
        text meaning
        text pronunciation
        text example
    }
    
    GRAMMAR_ITEMS {
        uuid id PK
        uuid lesson_id FK
        text topic
        text explanation
        text example
    }
    
    SPEAKING_TASKS {
        uuid id PK
        uuid lesson_id FK
        text sentence
        text audio_url
    }
    
    LISTENING_TASKS {
        uuid id PK
        uuid lesson_id FK
        text audio_url
        text transcript
        json questions
    }
    
    COURSE_PROGRESS {
        uuid id PK
        uuid user_id FK
        uuid course_id FK
        uuid last_lesson_id
        int completed_lessons
        int total_lessons
        float progress_percent
        timestamp last_accessed
    }
    
    ACHIEVEMENTS {
        uuid id PK
        uuid user_id FK
        text achievement_id
        text name
        text description
        timestamp unlocked_at
    }
    
    POSTS {
        uuid id PK
        uuid user_id FK
        text title
        text content
        timestamp created_at
        int likes_count
    }
    
    COMMENTS {
        uuid id PK
        uuid post_id FK
        uuid user_id FK
        text content
        timestamp created_at
    }
    
    LIKES {
        uuid id PK
        uuid post_id FK
        uuid user_id FK
        timestamp created_at
    }
```

### 5.2 Data Definition Language

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    username TEXT NOT NULL,
    avatar_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    language TEXT NOT NULL,
    level TEXT NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced')),
    description TEXT,
    duration_hours INT,
    cover_image TEXT
);

CREATE TABLE lessons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID REFERENCES courses(id),
    "order" INT NOT NULL,
    title TEXT NOT NULL,
    content TEXT
);

CREATE TABLE words (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lesson_id UUID REFERENCES lessons(id),
    word TEXT NOT NULL,
    meaning TEXT NOT NULL,
    pronunciation TEXT,
    example TEXT
);

CREATE TABLE grammar_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lesson_id UUID REFERENCES lessons(id),
    topic TEXT NOT NULL,
    explanation TEXT,
    example TEXT
);

CREATE TABLE speaking_tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lesson_id UUID REFERENCES lessons(id),
    sentence TEXT NOT NULL,
    audio_url TEXT
);

CREATE TABLE listening_tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lesson_id UUID REFERENCES lessons(id),
    audio_url TEXT,
    transcript TEXT,
    questions JSONB
);

CREATE TABLE course_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    course_id UUID REFERENCES courses(id),
    last_lesson_id UUID REFERENCES lessons(id),
    completed_lessons INT DEFAULT 0,
    total_lessons INT DEFAULT 0,
    progress_percent FLOAT DEFAULT 0,
    last_accessed TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, course_id)
);

CREATE TABLE achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    achievement_id TEXT NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    likes_count INT DEFAULT 0
);

CREATE TABLE comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    post_id UUID REFERENCES posts(id),
    user_id UUID REFERENCES users(id),
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    post_id UUID REFERENCES posts(id),
    user_id UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(post_id, user_id)
);

GRANT SELECT ON users TO anon;
GRANT SELECT ON courses TO anon;
GRANT SELECT ON lessons TO anon;
GRANT SELECT ON words TO anon;
GRANT SELECT ON grammar_items TO anon;
GRANT SELECT ON speaking_tasks TO anon;
GRANT SELECT ON listening_tasks TO anon;

GRANT ALL PRIVILEGES ON users TO authenticated;
GRANT ALL PRIVILEGES ON courses TO authenticated;
GRANT ALL PRIVILEGES ON lessons TO authenticated;
GRANT ALL PRIVILEGES ON words TO authenticated;
GRANT ALL PRIVILEGES ON grammar_items TO authenticated;
GRANT ALL PRIVILEGES ON speaking_tasks TO authenticated;
GRANT ALL PRIVILEGES ON listening_tasks TO authenticated;
GRANT ALL PRIVILEGES ON course_progress TO authenticated;
GRANT ALL PRIVILEGES ON achievements TO authenticated;
GRANT ALL PRIVILEGES ON posts TO authenticated;
GRANT ALL PRIVILEGES ON comments TO authenticated;
GRANT ALL PRIVILEGES ON likes TO authenticated;
```
