// The "tool" the AI can call to read the courses. It is a plain object with the two methods AI Connect's
// ToolSource type asks for, so it runs in the visitor's browser and needs no server.

import type { ToolDefinition, ToolSource } from '@tensorpass/aiconnect';
import { COURSES } from '../data/courses.ts';

export const LIST_COURSES = 'list_courses';

const DEFINITIONS: ToolDefinition[] = [
  {
    name: LIST_COURSES,
    description:
      'Returns every course in the catalogue with its title, level, length in weeks, hours per week, '
      + 'price in US dollars, topics and description.',
    // No arguments: with 10 courses the model can read them all and pick.
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
  },
];

export const courseTools: ToolSource = {
  async listTools() {
    return DEFINITIONS;
  },
  async callTool(name) {
    if (name !== LIST_COURSES) {
      throw new Error(`Unknown tool ${name}`);
    }
    return JSON.stringify(COURSES);
  },
};
