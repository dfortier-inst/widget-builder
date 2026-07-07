import type { DataSourceDef } from './types'

// Exact labels from the design brief's data source / category / sub-category reference
// table -- don't rename or invent additional ones.
export const sources: DataSourceDef[] = [
  {
    id: 'canvasdb',
    name: 'Canvas database (most in DAP)',
    categories: [
      {
        name: 'Student data',
        subs: [
          { name: 'Student participations', metrics: [
            { name: 'Total participations', unit: 'Count' },
            { name: 'Participation rate', unit: '%' },
            { name: 'Avg participations per student', unit: 'Count' },
          ] },
          { name: 'Page views', metrics: [
            { name: 'Total page views', unit: 'Count' },
            { name: 'Page views per session', unit: 'Count' },
            { name: 'Avg time on page', unit: 'Seconds' },
          ] },
          { name: 'Activity', metrics: [
            { name: 'Active days', unit: 'Days' },
            { name: 'Days since last activity', unit: 'Days' },
            { name: 'Avg session duration', unit: 'Minutes' },
          ] },
          { name: 'Submissions', metrics: [
            { name: 'On-time submissions', unit: '%' },
            { name: 'Late submissions', unit: 'Count' },
            { name: 'Missing submissions', unit: 'Count' },
            { name: 'Avg time to submit', unit: 'Days' },
          ] },
          { name: 'Grades', metrics: [
            { name: 'Average grade', unit: '%' },
            { name: 'Grade trend', unit: '%' },
            { name: 'Assignments graded', unit: 'Count' },
            { name: 'At-risk grade flags', unit: 'Count' },
          ] },
        ],
      },
      {
        name: 'Course data',
        subs: [
          { name: 'Enrollment', metrics: [
            { name: 'Total enrollment', unit: 'Count' },
            { name: 'Active enrollment', unit: 'Count' },
            { name: 'Drop rate', unit: '%' },
          ] },
          { name: 'Engagement', metrics: [
            { name: 'Engagement index', unit: '%' },
            { name: 'Active students', unit: 'Count' },
            { name: 'Discussion posts', unit: 'Count' },
          ] },
          { name: 'Content', metrics: [
            { name: 'Published items', unit: 'Count' },
            { name: 'Content views', unit: 'Count' },
            { name: 'Files accessed', unit: 'Count' },
          ] },
          { name: 'Performance', metrics: [
            { name: 'Average grade', unit: '%' },
            { name: 'Passing rate', unit: '%' },
            { name: 'At-risk students', unit: 'Count' },
          ] },
        ],
      },
      {
        name: 'Instructor data',
        subs: [
          { name: 'Activity', metrics: [
            { name: 'Login frequency', unit: 'Count' },
            { name: 'Active days', unit: 'Days' },
            { name: 'Time in course', unit: 'Minutes' },
          ] },
          { name: 'Student interactions', metrics: [
            { name: 'Messages sent', unit: 'Count' },
            { name: 'Feedback given', unit: 'Count' },
            { name: 'Avg response time', unit: 'Days' },
          ] },
          { name: 'Grading patterns', metrics: [
            { name: 'Grading turnaround', unit: 'Days' },
            { name: 'Ungraded submissions', unit: 'Count' },
            { name: 'Grade distribution spread', unit: '%' },
          ] },
        ],
      },
    ],
  },
  {
    id: 'canvaslogs',
    name: 'Canvas logs (in DAP)',
    categories: [
      {
        name: 'User actions',
        subs: [
          { name: 'Logins', metrics: [
            { name: 'Total logins', unit: 'Count' },
            { name: 'Unique users', unit: 'Count' },
            { name: 'Failed logins', unit: 'Count' },
          ] },
          { name: 'Content access', metrics: [
            { name: 'Content opens', unit: 'Count' },
            { name: 'Downloads', unit: 'Count' },
            { name: 'Access frequency', unit: 'Count' },
          ] },
          { name: 'Assignment actions', metrics: [
            { name: 'Assignment starts', unit: 'Count' },
            { name: 'Assignment views', unit: 'Count' },
            { name: 'Time to first attempt', unit: 'Days' },
          ] },
        ],
      },
    ],
  },
  {
    id: 'lti',
    name: 'LTI launch events',
    categories: [
      {
        name: 'LTI launches',
        subs: [
          { name: 'Tool usage', metrics: [
            { name: 'Total launches', unit: 'Count' },
            { name: 'Unique launchers', unit: 'Count' },
            { name: 'Launch frequency', unit: 'Count' },
          ] },
          { name: 'Tool performance', metrics: [
            { name: 'Avg load time', unit: 'Seconds' },
            { name: 'Error rate', unit: '%' },
            { name: 'Launch success rate', unit: '%' },
          ] },
        ],
      },
    ],
  },
  {
    id: 'mastery',
    name: 'Mastery Connect data',
    categories: [
      {
        name: 'Standards mastery',
        subs: [
          { name: 'Student proficiency', metrics: [
            { name: 'Proficient students', unit: '%' },
            { name: 'Mastery rate', unit: '%' },
            { name: 'Standards met', unit: 'Count' },
          ] },
          { name: 'Assessment data', metrics: [
            { name: 'Assessments taken', unit: 'Count' },
            { name: 'Average score', unit: '%' },
            { name: 'Retake rate', unit: '%' },
          ] },
        ],
      },
    ],
  },
  {
    id: 'parchment',
    name: 'Parchment Data',
    categories: [
      {
        name: 'Credentials & records',
        subs: [
          { name: 'Transcripts', metrics: [
            { name: 'Transcripts issued', unit: 'Count' },
            { name: 'Requests pending', unit: 'Count' },
            { name: 'Avg processing time', unit: 'Days' },
          ] },
          { name: 'Student outcomes', metrics: [
            { name: 'Completion rate', unit: '%' },
            { name: 'Credentials earned', unit: 'Count' },
            { name: 'Avg time to completion', unit: 'Days' },
          ] },
        ],
      },
    ],
  },
]
