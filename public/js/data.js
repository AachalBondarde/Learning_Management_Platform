const STORAGE_KEY_USERS = 'luminaLMSUsers';
const STORAGE_KEY_STATE = 'luminaLMSState';

const LMS_DEFAULT_COURSES = [
    {
      id: 1,
      title: 'Introduction to Web Development',
      description: 'Learn the basics of HTML, CSS, and JS.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80',
      videoUrl: "https://www.youtube.com/embed/UB1O30fR-EE?rel=0&modestbranding=1",
      progress: 45,
      modules: [
        {
          id: 11,
          title: 'Module 1: HTML Fundamentals',
          tasks: [
            { id: 101, title: 'Watch: HTML Intro', completed: true },
            { id: 102, title: 'Setup VS Code', completed: true },
            {
              id: 103,
              title: 'Quiz: HTML Basics',
              completed: false,
              questions: [
                {
                  q: 'What does HTML stand for?',
                  options: ['Hyper Text Markup Language', 'High Tech Multi Language', 'Hyper Tool Multi Language'],
                  correct: 0
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 2,
      title: 'UI/UX Design Masterclass',
      description: 'Master the art of creating stunning user interfaces and experiences.',
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563cc4c?auto=format&fit=crop&w=400&q=80',
      progress: 0,
      modules: [
        {
          id: 21,
          title: 'Module 1: Design Principles',
          tasks: [
            { id: 201, title: 'Watch: Color Theory', completed: false },
            { id: 202, title: 'Typography Basics', completed: false }
          ]
        }
      ]
    },
    {
      id: 3,
      title: 'Advanced Python for Data Science',
      description: 'Dive deep into Pandas, NumPy, and Scikit-Learn.',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80',
      progress: 0,
      modules: [
        {
          id: 31,
          title: 'Module 1: Data Analysis with Pandas',
          tasks: [
            { id: 301, title: 'DataFrame Operations', completed: false },
            { id: 302, title: 'Data Cleaning Techniques', completed: false }
          ]
        }
      ]
    },
    {
      id: 4,
      title: 'Modern React Development',
      description: 'Build scalable web applications with React 18 and Hooks.',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80',
      progress: 0,
      modules: [
        {
          id: 41,
          title: 'Module 1: React Fundamentals',
          tasks: [
            { id: 401, title: 'JSX and Components', completed: false },
            { id: 402, title: 'State and Props', completed: false }
          ]
        }
      ]
    },
    {
      id: 5,
      title: 'Cybersecurity Fundamentals',
      description: 'Learn to protect systems and networks from digital attacks.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&q=80',
      progress: 0,
      modules: [
        {
          id: 51,
          title: 'Module 1: Introduction to Cybersecurity',
          tasks: [
            { id: 501, title: 'Threat Landscape', completed: false },
            { id: 502, title: 'Encryption Basics', completed: false }
          ]
        }
      ]
    }
];

const LMS_DEFAULT_ASSIGNMENTS = [
    {
      id: 1,
      title: 'HTML Layouts Practice',
      dueDate: '2026-04-25',
      status: 'Pending',
      questions: [
        { q: 'Which tag is used for the main content area?', options: ['<header>', '<main>', '<footer>'], correct: 1 },
        { q: 'What is the purpose of the <aside> tag?', options: ['Main content', 'Sidebar content', 'Page footer'], correct: 1 }
      ]
    },
    {
      id: 2,
      title: 'CSS Flexbox Challenge',
      dueDate: '2026-04-26',
      status: 'Pending',
      questions: [
        { q: 'What property defines the main axis?', options: ['flex-direction', 'justify-content', 'align-items'], correct: 0 },
        { q: 'Which value makes items wrap?', options: ['nowrap', 'wrap', 'reverse'], correct: 1 }
      ]
    },
    {
      id: 3,
      title: 'JavaScript Logic Brainteaser',
      dueDate: '2026-04-28',
      status: 'Pending',
      questions: [
        { q: 'What is the result of 2 + \'2\' in JS?', options: ['4', '22', 'undefined'], correct: 1 },
        { q: 'Which method removes the last element from an array?', options: ['pop()', 'push()', 'shift()'], correct: 0 }
      ]
    },
    {
      id: 4,
      title: 'Responsive Design Audit',
      dueDate: '2026-04-30',
      status: 'Pending',
      questions: [
        { q: 'What does a Media Query target?', options: ['Browser color', 'Viewport width', 'Font size'], correct: 1 }
      ]
    },
    {
      id: 5,
      title: 'UI/UX User Flow Mapping',
      dueDate: '2026-05-02',
      status: 'Pending',
      questions: [
        { q: 'What is a \'User Persona\'?', options: ['A fictional user representation', 'A database table', 'A CSS class'], correct: 0 }
      ]
    },
    {
      id: 6,
      title: 'API Integration Project',
      dueDate: '2026-05-05',
      status: 'Pending',
      questions: [
        { q: 'What does JSON stand for?', options: ['Java Object Notation', 'JavaScript Object Notation', 'Just Simple Object Node'], correct: 1 },
        { q: 'Which status code means \'Not Found\'?', options: ['200', '404', '500'], correct: 1 }
      ]
    },
    {
      id: 7,
      title: 'Database Schema Design',
      dueDate: '2026-05-10',
      status: 'Pending',
      questions: [
        { q: 'What is a \'Primary Key\'?', options: ['A unique identifier', 'A common password', 'A style property'], correct: 0 },
        { q: 'Which command is used to add data?', options: ['SELECT', 'INSERT', 'DELETE'], correct: 1 }
      ]
    },
    {
      id: 8,
      title: 'UI Wireframing Project',
      dueDate: '2026-05-15',
      status: 'Pending',
      questions: [
        { q: 'What is the main purpose of a wireframe?', options: ['Visual design', 'Structural layout', 'Final code'], correct: 1 }
      ]
    },
    {
      id: 9,
      title: 'Python Data Cleaning',
      dueDate: '2026-05-18',
      status: 'Pending',
      questions: [
        { q: 'Which method drops NaN values?', options: ['dropna()', 'fillna()', 'remove()'], correct: 0 }
      ]
    },
    {
      id: 10,
      title: 'React Component Challenge',
      dueDate: '2026-05-20',
      status: 'Pending',
      questions: [
        { q: 'What hook is used for side effects?', options: ['useState', 'useEffect', 'useContext'], correct: 1 }
      ]
    },
    {
      id: 11,
      title: 'Network Security Audit',
      dueDate: '2026-05-25',
      status: 'Pending',
      questions: [
        { q: 'What does a Firewall do?', options: ['Speeds up internet', 'Filters traffic', 'Stores passwords'], correct: 1 }
      ]
    }
];

const LMS_DEFAULT_QUIZZES = [
    {
      id: 1,
      title: 'Web Basics Assessment',
      courseId: 1,
      questions: [
        { q: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyperlink Tool Markup', 'Home Tool Markup Language'], correct: 0 },
        { q: 'Which property is used to change background color?', options: ['color', 'bgcolor', 'background-color', 'fill'], correct: 2 }
      ]
    },
    {
      id: 2,
      title: 'JavaScript Logic Quiz',
      courseId: 2,
      questions: [
        { q: 'Which keyword is used to declare a constant?', options: ['var', 'let', 'const', 'fixed'], correct: 2 },
        { q: 'What is the output of typeof null?', options: ['null', 'undefined', 'object', 'string'], correct: 2 }
      ]
    }
];

function getStoredUsers() {
    const stored = localStorage.getItem(STORAGE_KEY_USERS);
    return stored ? JSON.parse(stored) : [];
}

function saveStoredUsers(users) {
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
}

function getAppState() {
    const storedState = localStorage.getItem(STORAGE_KEY_STATE);
    if (storedState) {
        return JSON.parse(storedState);
    }
    const initialState = {
        courses: JSON.parse(JSON.stringify(LMS_DEFAULT_COURSES)),
        assignments: JSON.parse(JSON.stringify(LMS_DEFAULT_ASSIGNMENTS))
    };
    localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(initialState));
    return initialState;
}

function saveAppState(state) {
    localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(state));
}

function getCourses() {
    return getAppState().courses;
}

function getCourse(courseId) {
    return getCourses().find((course) => course.id === courseId);
}

function getAssignments() {
    return getAppState().assignments;
}

function getQuizzes() {
    return LMS_DEFAULT_QUIZZES;
}

function updateCourse(course) {
    const state = getAppState();
    const existing = state.courses.find((item) => item.id === course.id);
    if (existing) {
        const index = state.courses.indexOf(existing);
        state.courses[index] = course;
        saveAppState(state);
    }
}

function toggleCourseTask(courseId, taskId, completed) {
    const state = getAppState();
    const course = state.courses.find((item) => item.id === courseId);
    if (!course) return null;

    let taskFound = false;
    course.modules.forEach((module) => {
        const task = module.tasks.find((item) => item.id === taskId);
        if (task) {
            task.completed = completed;
            taskFound = true;
        }
    });

    if (!taskFound) return null;

    const allTasks = course.modules.flatMap((m) => m.tasks);
    const completedCount = allTasks.filter((t) => t.completed).length;
    course.progress = Math.round((completedCount / allTasks.length) * 100);
    saveAppState(state);
    return course.progress;
}

function getUserFromCookie() {
    const value = `; ${document.cookie}`;
    const parts = value.split('; user=');
    if (parts.length === 2) {
        try {
            return JSON.parse(decodeURIComponent(parts.pop().split(';').shift()));
        } catch (_) {
            return null;
        }
    }
    return null;
}

function setUserCookie(user) {
    document.cookie = `user=${encodeURIComponent(JSON.stringify(user))}; path=/;`;
}

function clearUserCookie() {
    document.cookie = 'user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
}
