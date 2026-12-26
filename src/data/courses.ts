export interface CourseDetail {
  num: string;
  school: 'School of Aviation' | 'School of Fashion';
  badge: string;
  title: string;
  duration: string;
  desc: string;
  overview?: string;
  learningApproach?: string;
  eligibility: string;
  learn: string;
  pathway: string;
  img: string;
  highlights: string[];
  skills: string[];
  careers: string[];
}

export const COURSES_DATA: CourseDetail[] = [
  {
    num: '01',
    school: 'School of Aviation',
    badge: 'MR International · Most Popular',
    title: 'Cabin Crew Training',
    duration: '1 Year',
    desc: 'Build the skills, confidence and professionalism required to pursue a rewarding career as domestic and international airline cabin crew.',
    eligibility: '10+2, Any Stream',
    learn: 'Safety, Customer Service & Professional Grooming',
    pathway: 'Airline Cabin Crew Opportunities',
    img: '/course-2.jpg',
    highlights: [
      'In-flight safety & emergency procedures',
      'Airline-standard grooming & etiquette',
      'Mock cabin drills & interview coaching',
    ],
    skills: ['In-Flight Hospitality', 'Emergency & First Aid', 'Voice & Accent', 'Passenger Handling'],
    careers: ['Domestic & International Cabin Crew', 'VIP Charter Hostess', 'Ground Guest Relations'],
  },
  {
    num: '02',
    school: 'School of Aviation',
    badge: 'MR International · Management',
    title: 'Industry-Integrated MBA (2 Years)',
    duration: '2 Years',
    desc: 'Develop your aviation business knowledge, airport management skills and corporate leadership for high-growth roles in aviation and beyond.',
    eligibility: 'Graduation in Any Stream',
    learn: 'Aviation Management, Operations & Leadership',
    pathway: 'Airport & Corporate Management Roles',
    img: '/course-3.jpg',
    highlights: [
      'Airport & airline operations management',
      'Corporate communication & executive grooming',
      'Industry-integrated internships & placement prep',
    ],
    skills: ['Aviation Operations', 'Strategic Leadership', 'Customer Experience', 'Business Analytics'],
    careers: ['Airport Operations Manager', 'Airline Ground Services Lead', 'Corporate Aviation Executive'],
  },
  {
    num: '03',
    school: 'School of Aviation',
    badge: 'MR International · Ground Academy',
    title: 'Ground Academy – CPL Preparation (6 Months)',
    duration: '6 Months',
    desc: 'Prepare for your commercial pilot journey with structured ground-school training and focused coaching for DGCA theory examinations.',
    eligibility: '10+2 with Physics & Mathematics',
    learn: 'Air Navigation, Meteorology & Aviation Regulations',
    pathway: 'DGCA Ground Examination Preparation',
    img: '/course-1.jpg',
    highlights: [
      'DGCA Air Navigation & Meteorology mastery',
      'Air Regulations & Technical General coaching',
      'Regular mock exams & doubt-clearing sessions',
    ],
    skills: ['Air Navigation', 'Aviation Meteorology', 'Air Regulations', 'Flight Planning'],
    careers: ['Commercial Pilot (CPL) Pathway', 'Flight Operations Officer', 'Aviation Ground Instructor'],
  },
  {
    num: '04',
    school: 'School of Fashion',
    badge: 'MR International · University-Approved',
    title: 'Fashion & Styling (University-Approved Vocational Programme)',
    duration: 'Vocational Programme',
    desc: 'Explore your creativity and develop practical design, styling, and portfolio skills in our University-Approved Vocational Programme in Chennai.',
    eligibility: '10+2, Any Stream',
    learn: 'Fashion Design, Styling & Creative Portfolio',
    pathway: 'Fashion & Luxury Industry Opportunities',
    img: '/course-2.jpg',
    highlights: [
      'University-approved vocational certification',
      'Garment construction, draping & personal styling',
      'Portfolio shoots & industry runway exposure',
    ],
    skills: ['Fashion Styling', 'Design & Draping', 'Trend Forecasting', 'Visual Merchandising'],
    careers: ['Fashion Stylist', 'Apparel Designer', 'Luxury Brand Consultant'],
  },
];

export const FAQS_DATA = [
  {
    q: 'What programmes does MR International School of Aviation offer?',
    a: 'We offer specialised programmes in Aviation and Fashion, including degree and diploma courses.',
  },
  {
    q: 'Does the institution offer aviation and fashion courses?',
    a: 'Yes. Students can choose between our School of Aviation and School of Fashion.',
  },
  {
    q: 'What are the eligibility requirements for admission?',
    a: 'Most programmes require completion of 12th standard. Eligibility may vary by course.',
  },
  {
    q: 'Does the institution offer pilot training?',
    a: 'Yes. We offer a Pilot Training Programme with DGCA ground classes.',
  },
  {
    q: 'What career opportunities are available after completing these courses?',
    a: 'Students can explore career pathways in airlines, airport operations, fashion design, styling, modelling and merchandising.',
  },
  {
    q: 'How can I apply for admission?',
    a: 'Contact our admissions team by phone or WhatsApp at +91 80153 53223 or visit our campus in Maduravoyal, Chennai.',
  },
];


export const FACILITIES_DATA = [
  {
    num: '01',
    title: 'Grooming & Etiquette Studio',
    desc: 'Dedicated aviation grooming labs for poise, uniform presentation, and airline-standard hospitality.',
  },
  {
    num: '02',
    title: 'DGCA Ground Classrooms',
    desc: 'Focused navigation, meteorology, and air regulations classrooms equipped for CPL exam preparation.',
  },
  {
    num: '03',
    title: 'Interview & Mock Drills',
    desc: 'Structured group discussions, personal interview coaching, and airline assessment simulations.',
  },
];

export const TESTIMONIALS_DATA = [
  {
    quote:
      'The daily grooming sessions and mock interviews at MR International gave me the confidence to clear my airline assessment on the first attempt.',
    name: 'Priya Dharshini',
    role: 'Cabin Crew Trainee · Chennai',
  },
  {
    quote:
      'Our DGCA ground instructors broke down Air Navigation and Meteorology into clear, practical concepts that made every mock test manageable.',
    name: 'Karthik Subramanian',
    role: 'Ground Academy · CPL Batch',
  },
  {
    quote:
      'The Fashion & Styling studio projects helped me build a real editorial portfolio and understand how the industry works.',
    name: 'Ananya Krishnan',
    role: 'School of Fashion · Chennai',
  },
];