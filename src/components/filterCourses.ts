import type { Course, Level } from '../data/courses.ts';

export type LevelFilter = Level | 'All';

/** Keeps the courses of the chosen level whose title, description or topics contain the search text. */
export function filterCourses(courses: Course[], search: string, level: LevelFilter): Course[] {
  const text = search.trim().toLowerCase();
  return courses.filter((course) => {
    const matchesLevel = level === 'All' || course.level === level;
    const searchable = [course.title, course.description, ...course.topics].join(' ').toLowerCase();
    return matchesLevel && searchable.includes(text);
  });
}
