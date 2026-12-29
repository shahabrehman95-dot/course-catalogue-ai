import type { Course } from '../data/courses.ts';

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="card">
      <p className="card-level">{course.level}</p>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <dl className="card-facts">
        <div>
          <dt>Duration</dt>
          <dd>{course.durationWeeks} weeks</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{course.hoursPerWeek} h/week</dd>
        </div>
        <div>
          <dt>Price</dt>
          <dd>${course.priceUsd}</dd>
        </div>
      </dl>
      <ul className="card-topics" aria-label="Topics">
        {course.topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </article>
  );
}
