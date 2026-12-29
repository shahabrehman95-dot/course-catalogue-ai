import { AiChatPopup } from '@tensorpass/aiconnect-react';
import { courseTools, LIST_COURSES } from './courseTools.ts';

// What the model is told before the first question. It is visible to anyone in the browser, so it holds no secrets.
// An instruction is not a guarantee: the model can still get things wrong.
const SYSTEM = [
  'You help visitors choose a course from this catalogue.',
  `Call ${LIST_COURSES} before you answer anything about the courses.`,
  'Use only the facts in its result. Do not use outside knowledge about courses, prices or schedules.',
  'If the catalogue does not contain the answer, say that you do not know because the catalogue does not say.',
  'Keep answers short.',
].join(' ');

const SUGGESTIONS = [
  'Which course suits a beginner with 5 hours a week?',
  'What is the cheapest intermediate course?',
  'Which courses cover Python?',
];

export function CourseChat() {
  return (
    <AiChatPopup
      system={SYSTEM}
      tools={courseTools}
      // `scope` is one of the SDK's guards: it tells the model to redirect unrelated questions.
      guards={{ scope: 'the courses in this catalogue' }}
      title="Course helper"
      intro="Ask about the courses"
      suggestions={SUGGESTIONS}
      toolLabels={{ [LIST_COURSES]: 'Reading the catalogue' }}
      footer="AI can make mistakes. Check the course cards."
    />
  );
}
