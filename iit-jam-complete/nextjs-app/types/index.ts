export type UserRole = 'admin' | 'student';

export type Subject =
  | 'Physical Chemistry'
  | 'Organic Chemistry'
  | 'Inorganic Chemistry'
  | 'Basic Mathematics';

export interface User {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  target_exam_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface SyllabusTopic {
  id: string;
  subject: Subject;
  chapter_name: string;
  topic_name: string;
  youtube_video_id: string | null;
  drive_pdf_link: string | null;
  description: string | null;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Progress {
  id: string;
  user_id: string;
  topic_id: string;
  video_watched: boolean;
  notes_read: boolean;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Doubt {
  id: string;
  user_id: string;
  topic_tag: string | null;
  message: string;
  parent_id: string | null;
  created_at: string;
  user?: User;
  replies?: Doubt[];
}

export type ResourceType = 'formula' | 'cheatsheet' | 'link' | 'video';

export interface Resource {
  id: string;
  title: string;
  resource_type: ResourceType;
  content: string | null;
  external_link: string | null;
  subject: Subject | null;
  created_at: string;
}

export interface UserProgressSummary {
  user_id: string;
  full_name: string | null;
  email: string;
  topics_completed: number;
  videos_watched: number;
  notes_read: number;
  total_topics: number;
  completion_percentage: number;
}

export interface HeatmapData {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface DashboardStats {
  total_topics: number;
  completed_topics: number;
  videos_watched: number;
  notes_read: number;
  completion_percentage: number;
  streak_days: number;
  last_activity: string | null;
}

export interface SubjectProgress {
  subject: Subject;
  total: number;
  completed: number;
  percentage: number;
  color: string;
}
