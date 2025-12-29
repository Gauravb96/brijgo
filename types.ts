
export type VerificationStatus = 'UNVERIFIED' | 'PENDING' | 'VERIFIED' | 'REJECTED';

export interface Brijer {
  id: string;
  name: string;
  nameHindi: string;
  skills: string[];
  skillsHindi: string[];
  area: string;
  areaHindi: string;
  photoUrl: string;
  selfieUrl?: string; // For admin review
  aadhaarLastFour?: string; // Masked data
  rating: number;
  reviewCount: number;
  distance: string;
  verification: {
    phone: boolean;
    aadhaar: boolean;
    selfie: boolean;
    status: VerificationStatus;
  };
  history: JobHistory[];
  joinedDate: string;
  isActive: boolean;
  yearsExperience?: number;
  bio?: string;
  portfolioUrls?: string[];
}

export interface JobHistory {
  id: string;
  task: string;
  date: string;
  rating: number;
  feedback?: string;
}

export interface User {
  id: string;
  role: 'BRIJER' | 'CUSTOMER' | 'ADMIN';
  isVerified: boolean;
}

export type Language = 'EN' | 'HI';

export interface TranslationSet {
  welcome: string;
  subtitle: string;
  searchPlaceholder: string;
  findNearby: string;
  verifiedOnly: string;
  mapView: string;
  listView: string;
  becomeBrijer: string;
  login: string;
  verifyProfile: string;
  skills: string;
  distance: string;
  requestService: string;
  identityVerified: string;
  trustScore: string;
  experienceLevel: string;
  workHistory: string;
  adminDashboard: string;
  pendingVerifications: string;
  allBrijers: string;
  approve: string;
  reject: string;
  suspend: string;
}
