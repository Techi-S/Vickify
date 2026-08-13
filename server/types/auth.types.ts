import { ROLE } from '@prisma/client';

export type Permission =
  // ADMIN permissions
  | 'MANAGE_USERS'
  | 'MANAGE_SOCIAL_ACCOUNTS'
  | 'MANAGE_SETTINGS'
  | 'CREATE_EDIT_DELETE_CONTENT'
  | 'GENERATE_AI_CONTENT'
  | 'MANAGE_CALENDAR'
  | 'SCHEDULE'
  | 'PUBLISH'
  // EDITOR permissions
  | 'CREATE_EDIT_CONTENT'
  | 'GENERATE_CONTENT'
  | 'GENERATE_MEDIA'
  | 'SUBMIT_CONTENT_FOR_REVIEW'
  // REVIEWER permissions
  | 'REVIEW'
  | 'APPROVE_REJECT'
  | 'ADD_COMMENTS'
  // VIEWER permissions
  | 'READ_ONLY';

export const ROLE_PERMISSIONS: Record<ROLE, Permission[]> = {
  ADMIN: [
    'MANAGE_USERS',
    'MANAGE_SOCIAL_ACCOUNTS',
    'CREATE_EDIT_DELETE_CONTENT',
    'GENERATE_AI_CONTENT',
    'MANAGE_CALENDAR',
    'APPROVE_REJECT',
    'SCHEDULE',
    'PUBLISH',
    'MANAGE_SETTINGS',
    'READ_ONLY',
  ],
  EDITOR: [
    'CREATE_EDIT_CONTENT',
    'GENERATE_CONTENT',
    'GENERATE_MEDIA',
    'SUBMIT_CONTENT_FOR_REVIEW',
    'READ_ONLY',
  ],
  REVIEWER: ['REVIEW', 'APPROVE_REJECT', 'ADD_COMMENTS', 'READ_ONLY'],
  VIEWER: ['READ_ONLY'],
};

export interface AuthUser {
  id: string;
  email: string;
  name?: string | null;
  role: ROLE;
}
