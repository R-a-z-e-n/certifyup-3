
import { Internship } from './types';

export const MOCK_INTERNSHIPS: Internship[] = [
  {
    id: '1',
    title: 'Frontend Developer Intern',
    company: 'TechFlow Systems',
    category: 'Engineering',
    location: 'Remote',
    stipend: '$800 - $1,200',
    stipendValue: 1000,
    experienceLevel: 'Entry Level',
    duration: '3 Months',
    verified: true,
    postedDate: '2023-11-01',
    interviewType: 'Online',
    description: 'Work with React, Tailwind, and modern web technologies to build high-performance user interfaces. You will be part of our core product team, helping to refine our design system and implement complex features.',
    requirements: [
      'Proficiency in React and modern JavaScript (ES6+)',
      'Experience with Tailwind CSS or CSS-in-JS',
      'Understanding of responsive design principles',
      'Portfolio of personal or academic projects'
    ],
    payDetails: [
      '$1,000 monthly base stipend',
      'Performance-based bonus up to $200',
      'Monthly learning & development allowance'
    ],
    contact: {
      phone: '+1 (555) 012-3456',
      email: 'hiring@techflow.io',
      address: '123 Innovation Drive, Silicon Valley, CA'
    }
  },
  {
    id: '2',
    title: 'Marketing Specialist',
    company: 'GrowthGenius',
    category: 'Business',
    location: 'San Francisco, CA',
    stipend: '$1,500',
    stipendValue: 1500,
    experienceLevel: 'Intermediate',
    duration: '6 Months',
    verified: true,
    postedDate: '2023-10-24',
    interviewType: 'In-person',
    description: 'Help scale our digital presence through data-driven marketing campaigns and SEO optimization. You will analyze traffic trends and coordinate with our content team.',
    requirements: [
      'Strong analytical and communication skills',
      'Knowledge of Google Analytics and SEO tools',
      'Prior internship in marketing preferred',
      'Creative mindset and problem-solving ability'
    ],
    payDetails: [
      '$1,500 monthly fixed stipend',
      'Commuter benefits provided',
      'Free lunch at our SF office daily'
    ],
    contact: {
      phone: '+1 (555) 987-6543',
      email: 'careers@growthgenius.com',
      address: '500 Market St, San Francisco, CA'
    }
  },
  {
    id: '3',
    title: 'UI/UX Design Intern',
    company: 'PixelPerfect',
    category: 'Design',
    location: 'Remote',
    stipend: '$1,000',
    stipendValue: 1000,
    experienceLevel: 'Entry Level',
    duration: '3 Months',
    verified: false,
    postedDate: '2023-10-20',
    interviewType: 'Online',
    description: 'Collaborate with our design team to create beautiful and accessible user experiences. You will assist in wireframing, prototyping, and user research sessions.',
    requirements: [
      'Strong portfolio in Figma or Adobe XD',
      'Passionate about user-centric design',
      'Basic understanding of HTML/CSS is a plus',
      'Excellent visual storytelling skills'
    ],
    payDetails: [
      '$1,000 monthly stipend',
      'Home-office equipment reimbursement',
      'Flexible working hours'
    ],
    contact: {
      phone: '+1 (555) 444-3333',
      email: 'design@pixelperfect.studio',
      address: 'Remote-first Studio'
    }
  },
  {
    id: '4',
    title: 'Data Analyst Intern',
    company: 'InsightMetrics',
    category: 'Data Science',
    location: 'New York, NY',
    stipend: '$2,000',
    stipendValue: 2000,
    experienceLevel: 'Advanced',
    duration: '4 Months',
    verified: true,
    postedDate: '2023-11-05',
    interviewType: 'In-person',
    description: 'Analyze large datasets to extract meaningful business insights using Python and SQL. You will build dashboards for executive teams and optimize internal data flows.',
    requirements: [
      'Advanced knowledge of SQL and Python',
      'Experience with data visualization (Tableau/PowerBI)',
      'Background in Statistics or Applied Math',
      'Ability to translate complex data into clear reports'
    ],
    payDetails: [
      '$2,000 monthly stipend',
      'Project completion bonus ($500)',
      'In-person networking events in NYC'
    ],
    contact: {
      phone: '+1 (555) 222-1111',
      email: 'data-jobs@insightmetrics.com',
      address: '250 Broadway, New York, NY'
    }
  },
  {
    id: '5',
    title: 'Content Writing Intern',
    company: 'MediaBlast',
    category: 'Marketing',
    location: 'Remote',
    stipend: 'Unpaid (Certificate + LOR)',
    stipendValue: 0,
    experienceLevel: 'Entry Level',
    duration: '2 Months',
    verified: true,
    postedDate: '2023-11-06',
    interviewType: 'Online',
    description: 'Create engaging content for our blog and social media platforms. Great for portfolio building. You will research trending topics and write 2-3 articles per week.',
    requirements: [
      'Exceptional writing and storytelling skills',
      'Understanding of social media trends',
      'Ability to meet strict deadlines',
      'Basic knowledge of WordPress/CMS'
    ],
    payDetails: [
      'Unpaid internship',
      'Official Certificate of Completion',
      'Letter of Recommendation from Senior Editor'
    ],
    contact: {
      phone: '+1 (555) 777-8888',
      email: 'editor@mediablast.com',
      address: 'Remote / Virtual Office'
    }
  }
];

export const CATEGORIES = [
  'Engineering',
  'Business',
  'Design',
  'Data Science',
  'Marketing',
  'Sales',
  'HR'
];
