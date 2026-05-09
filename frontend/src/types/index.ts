// Shared TypeScript types for the application

export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'citizen' | 'officer' | 'admin' | 'super_admin';
  department?: string;
  avatar?: string;
  phone?: string;
  token?: string;
}

export interface AIAnalysis {
  sentiment: string;
  urgencyScore: number;
  summary: string;
  detectedCategory: string;
  isSpam: boolean;
  verificationScore: number;
}

export interface HistoryEntry {
  status: string;
  updatedBy?: User;
  comment: string;
  timestamp: string;
}

export interface Complaint {
  _id: string;
  citizen: User;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'emergency';
  status: 'submitted' | 'verified' | 'assigned' | 'in_progress' | 'escalated' | 'resolved';
  location: {
    address: string;
    coordinates: { lat: number; lng: number };
  };
  media: { type: string; url: string }[];
  aiAnalysis: AIAnalysis;
  assignedOfficer?: User;
  department: string;
  resolutionNotes?: string;
  history: HistoryEntry[];
  anonymous: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  _id: string;
  user: string;
  title: string;
  message: string;
  type: string;
  complaint?: { _id: string; title: string; status: string };
  read: boolean;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  pagination?: {
    total: number;
    page: number;
    pages: number;
    limit: number;
  };
}

export interface AnalyticsSummary {
  total: number;
  resolutionRate: number;
  byStatus: Record<string, number>;
  byCategory: Record<string, number>;
  byPriority: Record<string, number>;
  byDepartment: Record<string, number>;
}
