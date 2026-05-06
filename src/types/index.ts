export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  plan?: PlanType;
  coursesCompleted: number;
  totalProgress: number;
  joinedAt: string;
}

export type PlanType = 'psychology-clinic' | 'sports-psychology' | 'combo-total';

export interface Plan {
  id: PlanType;
  name: string;
  description: string;
  price: number;
  billingPeriod: 'monthly' | 'annual';
  features: string[];
  courses: string[];
  highlighted: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  category: PlanType | 'all';
  thumbnail: string;
  modules: Module[];
  totalLessons: number;
  duration: string;
  progress?: number;
  started?: boolean;
  completedAt?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  order: number;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  duration: number;
  order: number;
  completed: boolean;
  materials?: Material[];
}

export interface Material {
  id: string;
  title: string;
  type: 'pdf' | 'guide' | 'worksheet';
  url: string;
  downloadUrl: string;
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}
