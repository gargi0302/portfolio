export const skillsWindowLabel = 'computer / skills';

export const builtWithHeaders = ['Built with', 'Where I used it'] as const;

/** "Built with" table: each skill next to where it was actually used. */
export const builtWith: { skill: string; where: string }[] = [
  { skill: 'JavaScript', where: 'Luma, MinuteFlow, BioScan+, NutriTrack' },
  { skill: 'React', where: 'Luma, MinuteFlow, NutriTrack' },
  { skill: 'Node.js, Express.js', where: 'Luma, BioScan+' },
  { skill: 'Python, Flask', where: 'NutriTrack' },
  { skill: 'MongoDB', where: 'Luma, MinuteFlow, BioScan+' },
  { skill: 'SQLite', where: 'NutriTrack' },
  { skill: 'Tailwind CSS', where: 'MinuteFlow, Luma' },
  { skill: 'Vite, PWA, push', where: 'Luma' },
  { skill: 'JWT authentication', where: 'MinuteFlow' },
  { skill: 'Groq API', where: 'MinuteFlow: structured extraction from transcripts' },
  {
    skill: 'OpenAI API, NLP',
    where: 'Luma: AI shortcuts and prompt-built trackers. BioScan+: report analysis',
  },
  { skill: 'RAG semantic search', where: 'Luma: search across tracker entries' },
  { skill: 'EJS', where: 'Server-rendered templates' },
];

export const coursework = {
  title: 'Studied in coursework',
  note: "Topics from my coursework, kept separate from what I've built.",
  topics: [
    'Linear & logistic regression',
    'Decision trees',
    'K-means, K-medoids',
    'Neural networks & backprop',
    'CNNs: ResNet, VGG16, AlexNet, GoogLeNet',
    'RNNs',
    'YOLO & object detection',
    'Vision Transformers',
    'Software testing',
  ],
};
