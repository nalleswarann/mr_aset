export interface PageRoute {
  path: string;
  title: string;
  kicker: string;
  subtitle: string;
  courseNum?: string;
}

export const SITE_ROUTES: PageRoute[] = [
  {
    path: '/about',
    title: 'About Us',
    kicker: 'MR INTERNATIONAL SCHOOL OF AVIATION',
    subtitle: 'Shaping confident aviation and fashion professionals in Maduravoyal, Chennai - 600095.',
  },
  {
    path: '/school-of-aviation',
    title: 'School of Aviation',
    kicker: 'AVIATION ACADEMY · CHENNAI',
    subtitle: 'Cabin Crew Training, Industry-Integrated MBA, and DGCA CPL Ground Preparation.',
  },
  {
    path: '/school-of-fashion',
    title: 'School of Fashion',
    kicker: 'FASHION & STYLING · CHENNAI',
    subtitle: 'University-Approved Vocational Programme in Fashion & Styling.',
  },
  {
    path: '/cabin-crew-training',
    title: 'Cabin Crew Training',
    kicker: 'SCHOOL OF AVIATION · MOST POPULAR',
    subtitle: 'Industry-focused cabin safety, hospitality, grooming, and airline interview coaching.',
    courseNum: '01',
  },
  {
    path: '/industry-integrated-mba',
    title: 'Industry-Integrated MBA (2 Years)',
    kicker: 'SCHOOL OF AVIATION · MANAGEMENT',
    subtitle: '2-year management programme tailored for airport operations and corporate leadership.',
    courseNum: '02',
  },
  {
    path: '/ground-academy-cpl',
    title: 'Ground Academy – CPL Preparation (6 Months)',
    kicker: 'SCHOOL OF AVIATION · DGCA',
    subtitle: 'Structured 6-month ground school for DGCA Air Navigation, Meteorology & Regulations.',
    courseNum: '03',
  },
  {
    path: '/fashion-and-styling',
    title: 'Fashion & Styling',
    kicker: 'SCHOOL OF FASHION · UNIVERSITY-APPROVED',
    subtitle: 'Practical garment design, personal styling, draping, and portfolio development.',
    courseNum: '04',
  },
  {
    path: '/admissions',
    title: 'Admissions',
    kicker: 'NOW BOARDING · CHENNAI CAMPUS',
    subtitle: '4-step admission process, eligibility guidelines, and direct enquiry.',
  },
  {
    path: '/student-life',
    title: 'Student Life',
    kicker: 'CAMPUS & FACILITIES',
    subtitle: 'Grooming studios, DGCA classrooms, mock interviews, and student experiences.',
  },
  {
    path: '/career-opportunities',
    title: 'Career Opportunities',
    kicker: 'PLACEMENT & PATHWAYS',
    subtitle: 'From domestic and international airlines to luxury fashion houses.',
  },
  {
    path: '/news-and-events',
    title: 'News & Events',
    kicker: 'CAMPUS UPDATES',
    subtitle: 'Upcoming batches, aviation workshops, and fashion showcase announcements.',
  },
  {
    path: '/contact',
    title: 'Contact Us',
    kicker: 'MEGH TOWERS · MADURAVOYAL, CHENNAI',
    subtitle: 'Visit our campus or call +91 80153 53223 for admissions counselling.',
  },
];
