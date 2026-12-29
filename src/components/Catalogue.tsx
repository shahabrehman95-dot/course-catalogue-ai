import { useState } from 'react';
import { COURSES, LEVELS } from '../data/courses.ts';
import { CourseCard } from './CourseCard.tsx';
import { filterCourses } from './filterCourses.ts';
import type { LevelFilter } from './filterCourses.ts';

export function Catalogue() {
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState<LevelFilter>('All');
  const shown = filterCourses(COURSES, search, level);

  return (
    <section aria-labelledby="courses-heading">
      <h2 id="courses-heading">Courses</h2>
      <div className="filters">
        <label>
          Search
          <input type="search" value={search} placeholder="Title or topic"
            onChange={(event) => setSearch(event.target.value)} />
        </label>
        <label>
          Level
          <select value={level} onChange={(event) => setLevel(event.target.value as LevelFilter)}>
            <option value="All">All levels</option>
            {LEVELS.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>
      {/* role="status" makes screen readers announce the new count after filtering. */}
      <p className="count" role="status">
        {shown.length === 0 ? 'No courses match. Try another search or level.' : `Showing ${shown.length} of ${COURSES.length} courses`}
      </p>
      <ul className="cards">
        {shown.map((course) => (
          <li key={course.id}>
            <CourseCard course={course} />
          </li>
        ))}
      </ul>
    </section>
  );
}
