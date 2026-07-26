export interface Project {
  id: string;
  title: string;
  category: 'VLSI' | 'FPGA' | 'AI' | 'Software' | 'Embedded';
  description: string;
  detailedDescription?: string;
  image: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  highlights: string[];
  isFeatured?: boolean;
}

export interface Skill {
  id?: string;
  name: string;
  level: number; // 0 to 100
  icon: string;
}

export interface SkillCategory {
  id?: string;
  title: string;
  skills: Skill[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade: string;
  achievements: string[];
  coursework: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: 'Internship' | 'Research' | 'Project' | 'Open Source' | 'Full-time' | 'Membership' | 'Volunteering' | 'Leadership';
  description: string[];
  tags: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  badgeColor: string;
}

export interface Achievement {
  id: string;
  title: string;
  event: string;
  date: string;
  description: string;
  rank?: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  resumeUrl: string;
  summary: string;
  aboutParagraphs: string[];
  goals: string[];
  profilePictureUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  caption?: string;
  category?: string;
  dateAdded?: string;
}

export interface ContactMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface SiteSettings {
  primaryColor: string;
  accentColor: string;
  defaultDarkMode: boolean;
  websiteTitle: string;
  metaDescription: string;
  keywords: string;
  ogImage: string;
  logoText: string;
}

export interface ActivityLogItem {
  id: string;
  timestamp: string;
  action: string;
  section: string;
  details: string;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  skillsData: SkillCategory[];
  projectsData: Project[];
  educationData: EducationItem[];
  experienceData: ExperienceItem[];
  certificationsData: Certification[];
  achievementsData: Achievement[];
  galleryData: GalleryItem[];
  messagesData: ContactMessage[];
  siteSettings: SiteSettings;
  activityLogs: ActivityLogItem[];
  lastUpdated: string;
}
