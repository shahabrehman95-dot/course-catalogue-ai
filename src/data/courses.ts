// The only source of course information: the cards show it and the AI chat reads it.
// Every course is fictional.

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'] as const;

export type Level = (typeof LEVELS)[number];

export interface Course {
  id: string;
  title: string;
  level: Level;
  durationWeeks: number;
  hoursPerWeek: number;
  priceUsd: number;
  topics: string[];
  description: string;
}

export const COURSES: Course[] = [
  {
    id: 'web-foundations',
    title: 'Web Foundations',
    level: 'Beginner',
    durationWeeks: 6,
    hoursPerWeek: 4,
    priceUsd: 90,
    topics: ['HTML', 'CSS', 'accessibility'],
    description: 'Build and publish your first pages with semantic HTML and responsive CSS. No experience needed.',
  },
  {
    id: 'python-first-steps',
    title: 'Python First Steps',
    level: 'Beginner',
    durationWeeks: 8,
    hoursPerWeek: 5,
    priceUsd: 120,
    topics: ['Python', 'programming basics', 'automation'],
    description: 'Learn variables, loops and functions by automating small everyday tasks. No experience needed.',
  },
  {
    id: 'spreadsheets-to-insight',
    title: 'Spreadsheets to Insight',
    level: 'Beginner',
    durationWeeks: 4,
    hoursPerWeek: 3,
    priceUsd: 60,
    topics: ['spreadsheets', 'data analysis', 'charts'],
    description: 'Clean, summarise and chart real-looking data using formulas and pivot tables.',
  },
  {
    id: 'design-basics',
    title: 'Interface Design Basics',
    level: 'Beginner',
    durationWeeks: 5,
    hoursPerWeek: 6,
    priceUsd: 110,
    topics: ['design', 'typography', 'prototyping'],
    description: 'Practise layout, colour and type, then turn your ideas into a clickable prototype.',
  },
  {
    id: 'javascript-in-depth',
    title: 'JavaScript in Depth',
    level: 'Intermediate',
    durationWeeks: 8,
    hoursPerWeek: 7,
    priceUsd: 180,
    topics: ['JavaScript', 'asynchronous code', 'testing'],
    description: 'Understand closures, promises and modules. You should already write simple functions.',
  },
  {
    id: 'react-apps',
    title: 'Building Apps with React',
    level: 'Intermediate',
    durationWeeks: 10,
    hoursPerWeek: 8,
    priceUsd: 240,
    topics: ['React', 'TypeScript', 'state management'],
    description: 'Create typed, component-based apps. Assumes you are comfortable with JavaScript.',
  },
  {
    id: 'sql-for-analysts',
    title: 'SQL for Analysts',
    level: 'Intermediate',
    durationWeeks: 6,
    hoursPerWeek: 5,
    priceUsd: 150,
    topics: ['SQL', 'databases', 'data analysis'],
    description: 'Query, join and aggregate data to answer business questions. Some spreadsheet experience helps.',
  },
  {
    id: 'apis-with-node',
    title: 'APIs with Node.js',
    level: 'Intermediate',
    durationWeeks: 7,
    hoursPerWeek: 6,
    priceUsd: 170,
    topics: ['Node.js', 'HTTP', 'authentication'],
    description: 'Design, build and test a small web API. You should know basic JavaScript.',
  },
  {
    id: 'machine-learning-practice',
    title: 'Machine Learning in Practice',
    level: 'Advanced',
    durationWeeks: 12,
    hoursPerWeek: 10,
    priceUsd: 390,
    topics: ['machine learning', 'Python', 'statistics'],
    description: 'Train and evaluate models on messy data. Requires Python and basic statistics.',
  },
  {
    id: 'distributed-systems',
    title: 'Distributed Systems Design',
    level: 'Advanced',
    durationWeeks: 9,
    hoursPerWeek: 9,
    priceUsd: 350,
    topics: ['architecture', 'scaling', 'reliability'],
    description: 'Reason about replication, queues and failure. Requires experience running a web service.',
  },
];
