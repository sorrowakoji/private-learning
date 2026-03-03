// Mock data for the education platform

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  avatar: string;
  enrolledCourses: string[];
  completedQuizzes: Record<string, number>;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  instructor: string;
  instructorImage: string;
  thumbnail: string;
  rating: number;
  reviews: number;
  duration: string;
  level: string;
  students: number;
  lessons: string[];
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  videoUrl: string;
  content: string;
  duration: string;
  order: number;
}

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  description: string;
  questions: Question[];
  passingScore: number;
}

export interface Question {
  id: string;
  text: string;
  type: 'multiple-choice' | 'true-false';
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ForumThread {
  id: string;
  title: string;
  content: string;
  author: string;
  authorImage: string;
  createdAt: string;
  replies: number;
  views: number;
  category: string;
}

export interface ForumPost {
  id: string;
  threadId: string;
  author: string;
  authorImage: string;
  content: string;
  createdAt: string;
  likes: number;
}

export interface Teacher {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: string;
  specialty: string;
  courses: number;
  students: number;
  rating: number;
  experience: string;
  expertise: string[];
  schedule?: {
    day: string;
    time: string;
  }[];
}

export const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    password: 'demo123',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    enrolledCourses: ['1', '2'],
    completedQuizzes: { '1': 85 },
  },
  {
    id: '2',
    name: 'Demo User',
    email: 'demo@example.com',
    password: 'demo123',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Demo',
    enrolledCourses: [],
    completedQuizzes: {},
  },
];

export const MOCK_COURSES: Course[] = [
  {
    id: '0',
    title: 'Introduction to Science Learning',
    description:
      'Welcome to our science learning platform! This free introductory course shows you how to navigate lessons, watch videos, and engage with scientific content.',
    category: 'General Science',
    price: 0,
    instructor: 'Science Team',
    instructorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Science',
    thumbnail: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=400&h=300&fit=crop',
    rating: 4.9,
    reviews: 5420,
    duration: '1 hour',
    level: 'Beginner',
    students: 85432,
    lessons: ['0-1', '0-2', '0-3'],
  },
  {
    id: '1',
    title: 'Physics Fundamentals: Motion and Forces',
    description:
      'Explore the foundations of physics including Newton\'s laws, motion, energy, and forces. Build your understanding of how the physical world works.',
    category: 'Physics',
    price: 49.99,
    instructor: 'Sarah Johnson',
    instructorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e3d3439dd6c3?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 1250,
    duration: '8 weeks',
    level: 'Beginner',
    students: 15420,
    lessons: ['1', '2', '3', '4', '5'],
  },
  {
    id: '2',
    title: 'Advanced Chemistry: Organic Molecules',
    description:
      'Master organic chemistry by studying molecular structures, reactions, and mechanisms. Perfect for aspiring chemists and chemistry enthusiasts.',
    category: 'Chemistry',
    price: 79.99,
    instructor: 'Mike Chen',
    instructorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    thumbnail: 'https://images.unsplash.com/photo-1550259987-2ef147dbe81f?w=400&h=300&fit=crop',
    rating: 4.9,
    reviews: 2130,
    duration: '10 weeks',
    level: 'Intermediate',
    students: 22540,
    lessons: ['6', '7', '8', '9', '10'],
  },
  {
    id: '3',
    title: 'Biology Essentials: Cell and Genetics',
    description:
      'Dive into cellular biology and genetics. Learn about cell structures, functions, DNA, and heredity with engaging visualizations and experiments.',
    category: 'Biology',
    price: 59.99,
    instructor: 'Emma Wilson',
    instructorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    thumbnail: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 980,
    duration: '12 weeks',
    level: 'Beginner',
    students: 8230,
    lessons: ['11', '12', '13', '14', '15'],
  },
  {
    id: '4',
    title: 'Earth Sciences: Geology and Ecology',
    description:
      'Understand Earth\'s structure, geological processes, ecosystems, and environmental science. Explore plate tectonics, weather patterns, and biodiversity.',
    category: 'Earth Science',
    price: 54.99,
    instructor: 'Alex Rivera',
    instructorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    thumbnail: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=300&fit=crop',
    rating: 4.6,
    reviews: 745,
    duration: '6 weeks',
    level: 'Beginner',
    students: 5120,
    lessons: ['16', '17', '18', '19', '20'],
  },
  {
    id: '5',
    title: 'Astronomy: Exploring the Universe',
    description:
      'Journey through space and discover stars, galaxies, black holes, and cosmic phenomena. Learn observational astronomy and cosmology basics.',
    category: 'Astronomy',
    price: 69.99,
    instructor: 'David Kumar',
    instructorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    thumbnail: 'https://images.unsplash.com/photo-1444080748397-f442aa95c3e5?w=400&h=300&fit=crop',
    rating: 4.5,
    reviews: 520,
    duration: '8 weeks',
    level: 'Advanced',
    students: 3450,
    lessons: ['21', '22', '23', '24', '25'],
  },
  {
    id: '6',
    title: 'Environmental Science and Sustainability',
    description:
      'Learn about environmental systems, climate change, conservation, and sustainable practices. Make a positive impact on our planet.',
    category: 'Environmental Science',
    price: 74.99,
    instructor: 'Lisa Park',
    instructorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 890,
    duration: '10 weeks',
    level: 'Intermediate',
    students: 6780,
    lessons: ['26', '27', '28', '29', '30'],
  },
];

export const MOCK_LESSONS: Lesson[] = [
  {
    id: '0-1',
    courseId: '0',
    title: 'Welcome to EduLearn',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    content: 'Get an introduction to the EduLearn platform and what you can learn here.',
    duration: '8 min',
    order: 1,
  },
  {
    id: '0-2',
    courseId: '0',
    title: 'How to Watch Video Lessons',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    content: 'Learn how to access and watch video lessons with interactive features.',
    duration: '6 min',
    order: 2,
  },
  {
    id: '0-3',
    courseId: '0',
    title: 'Exploring the Course Catalog',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    content: 'Discover how to browse and enroll in courses that interest you.',
    duration: '7 min',
    order: 3,
  },
  {
    id: '1',
    courseId: '1',
    title: 'Introduction to HTML',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    content: 'Learn the basics of HTML structure and elements.',
    duration: '12 min',
    order: 1,
  },
  {
    id: '2',
    courseId: '1',
    title: 'CSS Styling Basics',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    content: 'Master CSS properties and selectors to style your websites.',
    duration: '15 min',
    order: 2,
  },
  {
    id: '3',
    courseId: '1',
    title: 'JavaScript Fundamentals',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    content: 'Learn JavaScript variables, functions, and control flow.',
    duration: '20 min',
    order: 3,
  },
  {
    id: '4',
    courseId: '1',
    title: 'DOM Manipulation',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    content: 'Interact with the DOM using JavaScript to create dynamic websites.',
    duration: '18 min',
    order: 4,
  },
  {
    id: '5',
    courseId: '1',
    title: 'Project: Build Your First Website',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    content: 'Combine HTML, CSS, and JavaScript to build a complete website.',
    duration: '45 min',
    order: 5,
  },
];

export const MOCK_QUIZZES: Quiz[] = [
  {
    id: '1',
    courseId: '1',
    title: 'HTML & CSS Fundamentals Quiz',
    description: 'Test your knowledge of HTML and CSS basics.',
    passingScore: 70,
    questions: [
      {
        id: '1',
        text: 'What does HTML stand for?',
        type: 'multiple-choice',
        options: [
          'Hyper Text Markup Language',
          'High Tech Modern Language',
          'Home Tool Markup Language',
          'Hyperlinks and Text Markup Language',
        ],
        correctAnswer: 0,
        explanation:
          'HTML stands for Hyper Text Markup Language, which is the standard markup language for creating web pages.',
      },
      {
        id: '2',
        text: 'CSS is used to style HTML elements.',
        type: 'true-false',
        options: ['True', 'False'],
        correctAnswer: 0,
        explanation:
          'Correct! CSS (Cascading Style Sheets) is used to style and layout HTML elements.',
      },
      {
        id: '3',
        text: 'Which CSS property is used to change the text color?',
        type: 'multiple-choice',
        options: ['text-color', 'color', 'font-color', 'text-style'],
        correctAnswer: 1,
        explanation: 'The color property in CSS is used to change the text color of elements.',
      },
    ],
  },
];

export const MOCK_FORUM_THREADS: ForumThread[] = [
  {
    id: '1',
    title: 'Understanding Newton\'s Laws of Motion',
    content: 'Can someone explain how Newton\'s three laws apply to everyday situations? I\'m struggling with the practical examples.',
    author: 'John Student',
    authorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    createdAt: '2024-01-15T10:30:00Z',
    replies: 12,
    views: 340,
    category: 'Physics',
  },
  {
    id: '2',
    title: 'Best lab safety practices for chemistry experiments',
    content: 'What are the essential safety protocols for handling hazardous chemicals? I want to ensure safe learning.',
    author: 'Sarah Chemist',
    authorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    createdAt: '2024-01-14T15:45:00Z',
    replies: 8,
    views: 210,
    category: 'Chemistry',
  },
  {
    id: '3',
    title: 'Genetics vs Environment: Nature vs Nurture debate',
    content: 'How much of our traits are determined by genetics vs environment? Would love to hear your perspectives.',
    author: 'Mike Biologist',
    authorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    createdAt: '2024-01-13T09:20:00Z',
    replies: 25,
    views: 580,
    category: 'Biology',
  },
  {
    id: '4',
    title: 'Climate change solutions and renewable energy',
    content: 'What are the most promising renewable energy technologies for combating climate change?',
    author: 'Emma Scientist',
    authorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    createdAt: '2024-01-12T14:00:00Z',
    replies: 15,
    views: 420,
    category: 'Earth Science',
  },
  {
    id: '5',
    title: 'Observing the night sky: telescope recommendations',
    content: 'I\'m new to astronomy. What telescope would you recommend for a beginner to observe planets and deep-sky objects?',
    author: 'Alex Stargazer',
    authorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    createdAt: '2024-01-11T11:15:00Z',
    replies: 32,
    views: 1020,
    category: 'Astronomy',
  },
];

export const MOCK_FORUM_POSTS: ForumPost[] = [
  {
    id: '1',
    threadId: '1',
    author: 'Expert Dev',
    authorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Expert',
    content: 'I recommend using React Developer Tools browser extension. It helps you inspect component props and state in real-time.',
    createdAt: '2024-01-15T11:00:00Z',
    likes: 24,
  },
  {
    id: '2',
    threadId: '1',
    author: 'Debug Master',
    authorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Debug',
    content: 'Also, console.log is your friend! Use it liberally during development to track variable values and execution flow.',
    createdAt: '2024-01-15T11:30:00Z',
    likes: 18,
  },
];

export const MOCK_TEACHERS: Teacher[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    title: 'Ph.D. in Physics | Senior Physics Instructor',
    bio: 'With 12+ years of experience in physics education, Sarah has taught over 15,000 students. She specializes in making complex physics concepts engaging and accessible.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    specialty: 'Physics',
    courses: 5,
    students: 15420,
    rating: 4.8,
    experience: '12+ years',
    expertise: ['Mechanics', 'Thermodynamics', 'Electromagnetism', 'Wave Physics', 'Quantum Basics'],
    schedule: [
      { day: 'Monday', time: '10:00 AM - 12:00 PM' },
      { day: 'Wednesday', time: '2:00 PM - 4:00 PM' },
      { day: 'Friday', time: '10:00 AM - 12:00 PM' },
    ],
  },
  {
    id: '2',
    name: 'Mike Chen',
    title: 'M.Sc. Chemistry | Organic Chemistry Specialist',
    bio: 'Mike is an accomplished organic chemist with research experience in pharmaceutical development. He\'s passionate about showing chemistry\'s real-world applications.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    specialty: 'Chemistry',
    courses: 4,
    students: 22540,
    rating: 4.9,
    experience: '10+ years',
    expertise: ['Organic Chemistry', 'Reaction Mechanisms', 'Stereochemistry', 'Synthesis', 'Lab Techniques'],
    schedule: [
      { day: 'Tuesday', time: '3:00 PM - 5:00 PM' },
      { day: 'Thursday', time: '9:00 AM - 11:00 AM' },
      { day: 'Saturday', time: '1:00 PM - 3:00 PM' },
    ],
  },
  {
    id: '3',
    name: 'Emma Wilson',
    title: 'Ph.D. in Biology | Molecular Biology Expert',
    bio: 'Emma holds a Ph.D. in Molecular Biology and has worked at leading research institutions. She brings cutting-edge biological science to her engaging courses.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    specialty: 'Biology',
    courses: 3,
    students: 8230,
    rating: 4.7,
    experience: '9+ years',
    expertise: ['Cell Biology', 'Genetics', 'Molecular Biology', 'DNA/RNA', 'Protein Synthesis'],
    schedule: [
      { day: 'Monday', time: '1:00 PM - 3:00 PM' },
      { day: 'Wednesday', time: '10:00 AM - 12:00 PM' },
      { day: 'Friday', time: '3:00 PM - 5:00 PM' },
    ],
  },
  {
    id: '4',
    name: 'Alex Rivera',
    title: 'M.Sc. Geology | Earth Sciences Educator',
    bio: 'Alex has led geological fieldwork across multiple continents. She combines classroom learning with real-world geological observations and case studies.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    specialty: 'Earth Science',
    courses: 4,
    students: 5120,
    rating: 4.6,
    experience: '8+ years',
    expertise: ['Plate Tectonics', 'Mineralogy', 'Stratigraphy', 'Ecology', 'Environmental Geology'],
    schedule: [
      { day: 'Tuesday', time: '10:00 AM - 12:00 PM' },
      { day: 'Thursday', time: '2:00 PM - 4:00 PM' },
      { day: 'Sunday', time: '11:00 AM - 1:00 PM' },
    ],
  },
  {
    id: '5',
    name: 'David Kumar',
    title: 'Ph.D. in Astronomy | Astrophysics Researcher',
    bio: 'David has published extensively on cosmic phenomena and dark matter. He connects classroom theory to real observatories and space missions.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    specialty: 'Astronomy',
    courses: 2,
    students: 3450,
    rating: 4.5,
    experience: '11+ years',
    expertise: ['Astrophysics', 'Cosmology', 'Stellar Evolution', 'Black Holes', 'Observational Astronomy'],
    schedule: [
      { day: 'Wednesday', time: '7:00 PM - 9:00 PM' },
      { day: 'Saturday', time: '3:00 PM - 5:00 PM' },
    ],
  },
  {
    id: '6',
    name: 'Lisa Park',
    title: 'M.Sc. Environmental Science | Sustainability Expert',
    bio: 'Lisa specializes in conservation and sustainable development. She brings field experience from conservation projects worldwide to inspire action.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    specialty: 'Environmental Science',
    courses: 3,
    students: 6780,
    rating: 4.7,
    experience: '7+ years',
    expertise: ['Conservation Biology', 'Climate Change', 'Renewable Energy', 'Ecosystems', 'Sustainability'],
    schedule: [
      { day: 'Monday', time: '4:00 PM - 6:00 PM' },
      { day: 'Thursday', time: '11:00 AM - 1:00 PM' },
      { day: 'Saturday', time: '10:00 AM - 12:00 PM' },
    ],
  },
];

export const COURSE_CATEGORIES = ['All', 'Physics', 'Chemistry', 'Biology', 'Earth Science', 'Astronomy', 'Environmental Science', 'General Science'];

export const FORUM_CATEGORIES = ['All', 'General', 'Physics', 'Chemistry', 'Biology', 'Earth Science', 'Astronomy'];

export const TEACHER_SPECIALTIES = ['All', 'Physics', 'Chemistry', 'Biology', 'Earth Science', 'Astronomy', 'Environmental Science'];
