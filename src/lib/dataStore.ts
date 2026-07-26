import { PortfolioData, PersonalInfo, SkillCategory, Project, EducationItem, ExperienceItem, Certification, Achievement, GalleryItem, ContactMessage, SiteSettings, ActivityLogItem } from '../types';
import { personalInfo as defaultInfo, skillsData as defaultSkills, projectsData as defaultProjects, educationData as defaultEdu, experienceData as defaultExp, certificationsData as defaultCerts, achievementsData as defaultAch } from '../data';

const monojEngineerPhoto = "/images/IMG_2116.JPG";
const collegeEceLabPhoto = "/images/college-ece-lab.svg";
const smartMiningMaskPhoto = "/images/mask.jpeg";
const fpgaVivadoBoardPhoto = "/images/fpga.jpeg";
const socialActivitiesPhoto = "/images/social-activities.svg";
const collegeCampusPhoto = "/images/college-campus.svg";

export { monojEngineerPhoto, collegeEceLabPhoto, smartMiningMaskPhoto, fpgaVivadoBoardPhoto, socialActivitiesPhoto, collegeCampusPhoto };

const STORAGE_KEY = 'monoj_portfolio_store_v3';

export const initialDefaultData: PortfolioData = {
  personalInfo: {
    ...defaultInfo,
    profilePictureUrl: monojEngineerPhoto
  },
  skillsData: defaultSkills,
  projectsData: defaultProjects,
  educationData: defaultEdu,
  experienceData: defaultExp,
  certificationsData: defaultCerts,
  achievementsData: defaultAch,
  galleryData: [{
      id: "gal-ide-1",
      title: "IDE Bootcamp 2026 - Inaugural Session",
      imageUrl: "/images/ide1.jpeg",
      caption: "Opening ceremony of the IDE Bootcamp 2026 organized by Ministry of Education & AICTE.",
      category: "IDE Bootcamp 2026",
      dateAdded: "2026-07-26"
    },
    {
      id: "gal-ide-2",
      title: "IDE Bootcamp 2026 - Workshop in Progress",
      imageUrl: "/images/ide2.jpeg",
      caption: "Hands-on workshop session during the IDE Bootcamp 2026 with active participant engagement.",
      category: "IDE Bootcamp 2026",
      dateAdded: "2026-07-26"
    },
    {
      id: "gal-ide-3",
      title: "IDE Bootcamp 2026 - Team Collaboration",
      imageUrl: "/images/ide3.jpeg",
      caption: "Students collaborating on innovative project ideas during the IDE Bootcamp 2026.",
      category: "IDE Bootcamp 2026",
      dateAdded: "2026-07-26"
    },
    {
      id: "gal-ide-4",
      title: "IDE Bootcamp 2026 - Technical Session",
      imageUrl: "/images/ide4.jpeg",
      caption: "Expert-led technical session on innovation and entrepreneurship at IDE Bootcamp 2026.",
      category: "IDE Bootcamp 2026",
      dateAdded: "2026-07-26"
    },
    {
      id: "gal-ide-5",
      title: "IDE Bootcamp 2026 - Group Discussion",
      imageUrl: "/images/ide5.jpeg",
      caption: "Group discussion and brainstorming session among IDE Bootcamp 2026 participants.",
      category: "IDE Bootcamp 2026",
      dateAdded: "2026-07-26"
    },
    {
      id: "gal-ide-6",
      title: "IDE Bootcamp 2026 - Project Showcase",
      imageUrl: "/images/ide6.jpeg",
      caption: "Project showcase and evaluation during the IDE Bootcamp 2026 capstone event.",
      category: "IDE Bootcamp 2026",
      dateAdded: "2026-07-26"
    },
    {
      id: "gal-ide-7",
      title: "IDE Bootcamp 2026 - Certificate Ceremony",
      imageUrl: "/images/ide7.jpeg",
      caption: "Certificate distribution ceremony marking the successful completion of IDE Bootcamp 2026.",
      category: "IDE Bootcamp 2026",
      dateAdded: "2026-07-26"
    },
    {
      id: "gal-ide-8",
      title: "IDE Bootcamp 2026 - Capstone Presentation",
      imageUrl: "/images/ide8.jpeg",
      caption: "Presenting final project innovations and prototypes on the concluding day of IDE Bootcamp 2026.",
      category: "IDE Bootcamp 2026",
      dateAdded: "2026-07-26"
    }
  ],
  messagesData: [],
  siteSettings: {
    primaryColor: "#06b6d4",
    accentColor: "#3b82f6",
    defaultDarkMode: true,
    websiteTitle: "Monoj Dandapat | Electronics & Telecommunication Engineer",
    metaDescription: "Portfolio of Monoj Dandapat - Specializing in VLSI, FPGA, SystemVerilog, and Smart Embedded Systems.",
    keywords: "VLSI, FPGA, SystemVerilog, ESP32, Electronics, Embedded Systems, Semiconductor",
    ogImage: monojEngineerPhoto,
    logoText: "MD"
  },
  activityLogs: [
    {
      id: "act-1",
      timestamp: new Date().toISOString(),
      action: "System Initialized",
      section: "DataStore",
      details: "Static portfolio data initialized."
    }
  ],
  lastUpdated: new Date().toISOString()
};

// Internal memory state
let currentData: PortfolioData = loadLocalData();
let historyStack: PortfolioData[] = [];
type Listener = (data: PortfolioData) => void;
const listeners: Set<Listener> = new Set();

function loadLocalData(): PortfolioData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Merge experienceData: use defaults (with latest company names) 
      // and only overlay mutable fields from saved data
      const mergedExperience = initialDefaultData.experienceData.map(
        (e: ExperienceItem) => {
          const saved = (parsed.experienceData || []).find((s: ExperienceItem) => s.id === e.id);
          if (saved) {
            return {
              ...e,
              // Only allow these fields to be overridden from saved data
              description: saved.description || e.description,
              tags: saved.tags || e.tags,
              period: saved.period || e.period,
              location: saved.location || e.location
            };
          }
          return e;
        }
      );
      // Add any saved entries that don't exist in defaults (user-added via admin)
      for (const savedExp of (parsed.experienceData || [])) {
        if (!initialDefaultData.experienceData.some((de: ExperienceItem) => de.id === savedExp.id)) {
          mergedExperience.push(savedExp);
        }
      }
      // Merge galleryData: ensure default entries (including new IDE Bootcamp items) are present,
      // and add any user-added entries from saved data
      const mergedGallery = [...initialDefaultData.galleryData];
      for (const savedGal of (parsed.galleryData || [])) {
        const existingIdx = mergedGallery.findIndex((g: GalleryItem) => g.id === savedGal.id);
        if (existingIdx >= 0) {
          // Preserve any user-overridden fields
          mergedGallery[existingIdx] = { ...mergedGallery[existingIdx], ...savedGal };
        } else {
          // User-added entry via admin
          mergedGallery.push(savedGal);
        }
      }
      return {
        ...initialDefaultData,
        ...parsed,
        galleryData: mergedGallery,
        experienceData: mergedExperience,
        personalInfo: {
          ...initialDefaultData.personalInfo,
          ...(parsed.personalInfo || {})
        },
        siteSettings: {
          ...initialDefaultData.siteSettings,
          ...(parsed.siteSettings || {})
        }
      };
    }
  } catch (err) {
    console.warn('Failed to parse localStorage dataStore:', err);
  }
  return initialDefaultData;
}

function saveLocalData(data: PortfolioData, logAction?: { action: string; section: string; details: string }) {
  historyStack.push(JSON.parse(JSON.stringify(currentData)));
  if (historyStack.length > 20) historyStack.shift();

  if (logAction) {
    const newLog: ActivityLogItem = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      ...logAction
    };
    data.activityLogs = [newLog, ...(data.activityLogs || [])].slice(0, 50);
  }

  data.lastUpdated = new Date().toISOString();
  currentData = data;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.warn('localStorage save error:', err);
  }

  notifyListeners();
}

function notifyListeners() {
  listeners.forEach((fn) => {
    try {
      fn(currentData);
    } catch (e) {
      console.warn('Listener notification failed:', e);
    }
  });
}

export const subscribeToDataStore = (fn: Listener) => {
  listeners.add(fn);
  try {
    fn(currentData);
  } catch (err) {
    console.warn('Error notifying subscriber:', err);
  }
  return () => {
    listeners.delete(fn);
  };
};

export const getPortfolioData = (): PortfolioData => currentData;

export const hydrateFromSupabase = async (): Promise<boolean> => {
  return false;
};

// --- DATA MODIFIERS ---

export const updatePersonalInfo = (info: Partial<PersonalInfo>) => {
  const updated = {
    ...currentData,
    personalInfo: { ...currentData.personalInfo, ...info }
  };
  saveLocalData(updated, { action: 'Updated Personal Info', section: 'Hero/About', details: 'Updated profile details & social links' });
};

// PROJECTS
export const addProject = (project: Omit<Project, 'id'>) => {
  const newProj: Project = {
    ...project,
    id: `proj-${Date.now()}`
  };
  const updated = {
    ...currentData,
    projectsData: [newProj, ...currentData.projectsData]
  };
  saveLocalData(updated, { action: 'Added Project', section: 'Projects', details: `Added "${project.title}"` });
};

export const updateProject = (id: string, project: Partial<Project>) => {
  const updated = {
    ...currentData,
    projectsData: currentData.projectsData.map((p) => (p.id === id ? { ...p, ...project } : p))
  };
  saveLocalData(updated, { action: 'Updated Project', section: 'Projects', details: `Updated "${project.title || id}"` });
};

export const deleteProject = (id: string) => {
  const proj = currentData.projectsData.find(p => p.id === id);
  const updated = {
    ...currentData,
    projectsData: currentData.projectsData.filter((p) => p.id !== id)
  };
  saveLocalData(updated, { action: 'Deleted Project', section: 'Projects', details: `Deleted "${proj?.title || id}"` });
};

// SKILLS
export const updateSkillsData = (skills: SkillCategory[]) => {
  const updated = {
    ...currentData,
    skillsData: skills
  };
  saveLocalData(updated, { action: 'Updated Skills Matrix', section: 'Skills', details: 'Re-configured technical competencies' });
};

// EDUCATION
export const addEducation = (edu: Omit<EducationItem, 'id'>) => {
  const newItem: EducationItem = { ...edu, id: `edu-${Date.now()}` };
  const updated = { ...currentData, educationData: [newItem, ...currentData.educationData] };
  saveLocalData(updated, { action: 'Added Education', section: 'Education', details: `Added ${edu.degree}` });
};

export const updateEducation = (id: string, edu: Partial<EducationItem>) => {
  const updated = {
    ...currentData,
    educationData: currentData.educationData.map((e) => (e.id === id ? { ...e, ...edu } : e))
  };
  saveLocalData(updated, { action: 'Updated Education', section: 'Education', details: `Updated ${edu.degree || id}` });
};

export const deleteEducation = (id: string) => {
  const updated = {
    ...currentData,
    educationData: currentData.educationData.filter((e) => e.id !== id)
  };
  saveLocalData(updated, { action: 'Deleted Education', section: 'Education', details: `Deleted entry ${id}` });
};

// EXPERIENCE
export const addExperience = (exp: Omit<ExperienceItem, 'id'>) => {
  const newItem: ExperienceItem = { ...exp, id: `exp-${Date.now()}` };
  const updated = { ...currentData, experienceData: [newItem, ...currentData.experienceData] };
  saveLocalData(updated, { action: 'Added Experience', section: 'Experience', details: `Added ${exp.role} at ${exp.company}` });
};

export const updateExperience = (id: string, exp: Partial<ExperienceItem>) => {
  const updated = {
    ...currentData,
    experienceData: currentData.experienceData.map((e) => (e.id === id ? { ...e, ...exp } : e))
  };
  saveLocalData(updated, { action: 'Updated Experience', section: 'Experience', details: `Updated ${exp.role || id}` });
};

export const deleteExperience = (id: string) => {
  const updated = {
    ...currentData,
    experienceData: currentData.experienceData.filter((e) => e.id !== id)
  };
  saveLocalData(updated, { action: 'Deleted Experience', section: 'Experience', details: `Deleted experience ${id}` });
};

// CERTIFICATIONS
export const addCertification = (cert: Omit<Certification, 'id'>) => {
  const newItem: Certification = { ...cert, id: `cert-${Date.now()}` };
  const updated = { ...currentData, certificationsData: [newItem, ...currentData.certificationsData] };
  saveLocalData(updated, { action: 'Added Certification', section: 'Certifications', details: `Added ${cert.title}` });
};

export const updateCertification = (id: string, cert: Partial<Certification>) => {
  const updated = {
    ...currentData,
    certificationsData: currentData.certificationsData.map((c) => (c.id === id ? { ...c, ...cert } : c))
  };
  saveLocalData(updated, { action: 'Updated Certification', section: 'Certifications', details: `Updated ${cert.title || id}` });
};

export const deleteCertification = (id: string) => {
  const updated = {
    ...currentData,
    certificationsData: currentData.certificationsData.filter((c) => c.id !== id)
  };
  saveLocalData(updated, { action: 'Deleted Certification', section: 'Certifications', details: `Deleted certification ${id}` });
};

// ACHIEVEMENTS
export const addAchievement = (ach: Omit<Achievement, 'id'>) => {
  const newItem: Achievement = { ...ach, id: `ach-${Date.now()}` };
  const updated = { ...currentData, achievementsData: [newItem, ...currentData.achievementsData] };
  saveLocalData(updated, { action: 'Added Achievement', section: 'Achievements', details: `Added ${ach.title}` });
};

export const updateAchievement = (id: string, ach: Partial<Achievement>) => {
  const updated = {
    ...currentData,
    achievementsData: currentData.achievementsData.map((a) => (a.id === id ? { ...a, ...ach } : a))
  };
  saveLocalData(updated, { action: 'Updated Achievement', section: 'Achievements', details: `Updated ${ach.title || id}` });
};

export const deleteAchievement = (id: string) => {
  const updated = {
    ...currentData,
    achievementsData: currentData.achievementsData.filter((a) => a.id !== id)
  };
  saveLocalData(updated, { action: 'Deleted Achievement', section: 'Achievements', details: `Deleted achievement ${id}` });
};

// GALLERY
export const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
  const newItem: GalleryItem = { ...item, id: `gal-${Date.now()}`, dateAdded: new Date().toISOString().split('T')[0] };
  const updated = { ...currentData, galleryData: [newItem, ...currentData.galleryData] };
  saveLocalData(updated, { action: 'Uploaded Image', section: 'Gallery', details: `Added ${item.title || 'new gallery image'}` });
};

export const updateGalleryItem = (id: string, updates: Partial<Omit<GalleryItem, 'id'>>) => {
  const item = currentData.galleryData.find(g => g.id === id);
  const updated = {
    ...currentData,
    galleryData: currentData.galleryData.map((g) => (g.id === id ? { ...g, ...updates } : g))
  };
  saveLocalData(updated, { action: 'Updated Gallery Image', section: 'Gallery', details: `Updated "${updates.title || item?.title || id}"` });
};

export const deleteGalleryItem = (id: string) => {
  const updated = { ...currentData, galleryData: currentData.galleryData.filter((g) => g.id !== id) };
  saveLocalData(updated, { action: 'Deleted Image', section: 'Gallery', details: `Deleted gallery image ${id}` });
};

// MESSAGES
export const addContactMessage = (msg: { senderName: string; senderEmail: string; subject: string; message: string }) => {
  const newMsg: ContactMessage = {
    id: `msg-${Date.now()}`,
    ...msg,
    isRead: false,
    createdAt: new Date().toISOString()
  };
  const updated = { ...currentData, messagesData: [newMsg, ...currentData.messagesData] };
  saveLocalData(updated, { action: 'Received Contact Message', section: 'Messages', details: `Message from ${msg.senderName}` });
};

export const markMessageRead = (id: string) => {
  const updated = {
    ...currentData,
    messagesData: currentData.messagesData.map((m) => (m.id === id ? { ...m, isRead: true } : m))
  };
  saveLocalData(updated);
};

export const deleteMessage = (id: string) => {
  const updated = {
    ...currentData,
    messagesData: currentData.messagesData.filter((m) => m.id !== id)
  };
  saveLocalData(updated, { action: 'Deleted Message', section: 'Messages', details: `Deleted message ${id}` });
};

// SETTINGS
export const updateSiteSettings = (settings: Partial<SiteSettings>) => {
  const updated = {
    ...currentData,
    siteSettings: { ...currentData.siteSettings, ...settings }
  };
  saveLocalData(updated, { action: 'Updated Site Settings', section: 'Settings', details: 'Updated theme / SEO configuration' });
};

// UNDO & BACKUP / EXPORT / IMPORT
export const undoLastChange = (): boolean => {
  if (historyStack.length === 0) return false;
  const previous = historyStack.pop();
  if (previous) {
    currentData = previous;
    notifyListeners();
    return true;
  }
  return false;
};

export const exportBackupJSON = (): string => {
  return JSON.stringify(currentData, null, 2);
};

export const importBackupJSON = (jsonStr: string): boolean => {
  try {
    const parsed = JSON.parse(jsonStr);
    if (parsed.personalInfo && parsed.projectsData && parsed.skillsData) {
      saveLocalData(parsed, { action: 'Imported Backup', section: 'System', details: 'Restored state from uploaded JSON file' });
      return true;
    }
  } catch (err) {
    console.error('Import backup failed:', err);
  }
  return false;
};

export const resetToDefaults = () => {
  saveLocalData(initialDefaultData, { action: 'Reset Portfolio', section: 'System', details: 'Restored default factory content' });
};

// DRAFT SAVER HELPER (in-memory)
let inMemoryDraft: any = null;

export const saveDraft = (draft: any) => {
  inMemoryDraft = draft;
};

export const loadDraft = () => {
  return inMemoryDraft;
};

export const clearDraft = () => {
  inMemoryDraft = null;
};
