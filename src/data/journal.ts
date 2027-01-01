export const journalEntries = [
  {
    title: 'Building a Practical OCR Review Workflow',
    date: 'Technical note',
    readingTime: '4 min read',
    category: 'Computer Vision',
    status: 'Draft',
    introduction:
      'A repository-backed view of how plate recognition can be separated from human review instead of treating every OCR result as equally reliable.',
    content: [
      'Camera-assisted OCR is useful for parking workflows, but low-quality images and uncertain text require a clear review state.',
      'A practical interface can present extracted text, confidence information, and manual correction actions while keeping the original vehicle record separate.',
      'This project remains in development: physical camera integration and trained-model deployment are configuration-dependent and are not presented as deployed production features.',
    ],
    relatedProject: 'Smart Parking with ALPR',
  },
  {
    title: 'Structuring a Full-Stack Project for Maintainability',
    date: 'Technical note',
    readingTime: '3 min read',
    category: 'Software Engineering',
    status: 'Draft',
    introduction:
      'Lessons visible across the portfolio: separate user-facing workflows, external integrations, and core project data.',
    content: [
      'A clear project structure makes setup-dependent services easier to isolate. Core flows should remain understandable even when an API key or external service is unavailable.',
      'For web applications, keeping UI state, API contracts, and repository-backed documentation distinct improves implementation and maintenance.',
      'The portfolio uses this principle when documenting optional integrations for Project NIPA and configuration-dependent capabilities for Smart Parking.',
    ],
    relatedProject: 'Project NIPA',
  },
] as const
