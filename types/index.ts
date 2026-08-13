export type SystemStatus = 'ok' | 'degraded' | 'error';
export type DatabaseStatus = 'connected' | 'disconnected';

export interface HealthApiResponse {
  status: SystemStatus;
  database: DatabaseStatus;
  timestamp?: string;
  error?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name?: string | null;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContentDraft {
  id: string;
  title: string;
  body: string;
  status: 'DRAFT' | 'SCHEDULED' | 'PUBLISHED' | 'ARCHIVED';
  scheduledAt?: Date | null;
  publishedAt?: Date | null;
  tags: string[];
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
}
