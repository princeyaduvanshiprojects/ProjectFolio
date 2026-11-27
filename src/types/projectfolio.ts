export type AcademicQualification =
  | 'B.Tech'
  | 'B.E.'
  | 'M.Tech'
  | 'M.E.'
  | 'Diploma Engineering'
  | 'BCA'
  | 'MCA'
  | 'B.Sc. Computer Science'
  | 'B.Sc. Information Technology'
  | 'B.Sc. Data Science'
  | 'B.Sc. Artificial Intelligence'
  | 'B.Sc. Cybersecurity'
  | 'Other Engineering / Technology';

export type ProjectType =
  | 'Academic Project'
  | 'Mini Project'
  | 'Major Project'
  | 'Hackathon Project'
  | 'Ideathon Project'
  | 'Research Project'
  | 'Personal Project'
  | 'Startup Prototype'
  | 'Open Source Project'
  | 'Team Project';

export type ProjectStatus =
  | 'Idea'
  | 'In Development'
  | 'Prototype'
  | 'Completed'
  | 'Looking for Contributors'
  | 'Open Source'
  | 'Archived';

export type ProjectVisibility = 'Public' | 'Unlisted' | 'Private';

export type ContributorRole =
  | 'Project Lead'
  | 'Frontend Developer'
  | 'Backend Developer'
  | 'Full-Stack Developer'
  | 'UI/UX Designer'
  | 'Researcher'
  | 'Data Scientist'
  | 'Machine Learning Engineer'
  | 'AI Engineer'
  | 'Hardware Engineer'
  | 'IoT Developer'
  | 'Cybersecurity Researcher'
  | 'Documentation'
  | 'Testing and QA';

export interface StudentProfile {
  id: string;
  username: string;
  fullName: string;
  email: string;
  avatarUrl?: string;
  headline: string;
  bio: string;
  qualification: AcademicQualification;
  institution: string;
  specialization: string;
  academicYear: string;
  graduationYear: number;
  location?: string;
  skills: string[];
  interests: string[];
  githubUrl?: string;
  linkedinUrl?: string;
  websiteUrl?: string;
  visibility: 'Public' | 'Private';
  joinedAt: string;
}

export interface ProjectCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface ProjectContributor {
  id: string;
  projectId: string;
  userId?: string;
  username?: string;
  fullName?: string;
  invitedEmail?: string;
  role: ContributorRole;
  contributionDescription: string;
  status: 'pending' | 'accepted' | 'declined';
  invitedAt: string;
  acceptedAt?: string;
}

export interface ReviewRatings {
  [criterion: string]: number;
}

export interface ProjectReview {
  id: string;
  projectId: string;
  reviewerId: string;
  reviewType: 'technical' | 'community';
  overallRating: number;
  criteria: ReviewRatings;
  feedback: string;
  createdAt: string;
}

export interface ProjectComment {
  id: string;
  projectId: string;
  userId: string;
  parentId?: string;
  content: string;
  createdAt: string;
}

export interface Project {
  id: string;
  ownerId: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problemStatement: string;
  proposedSolution: string;
  howItWorks: string;
  targetAudience: string;
  participationAchievements?: string;
  academicContext?: string;
  categorySlug: string;
  projectType: ProjectType;
  status: ProjectStatus;
  visibility: ProjectVisibility;
  isDraft: boolean;
  isFeatured?: boolean;
  coverImageUrl?: string;
  schematicVariant?: 'neural' | 'network' | 'compiler' | 'robotics';
  technologies: string[];
  languages: string[];
  githubUrl?: string;
  demoUrl?: string;
  documentationUrl?: string;
  videoUrl?: string;
  researchPaperUrl?: string;
  viewsCount: number;
  likesUserIds: string[];
  bookmarkedUserIds: string[];
  publishedAt: string;
  updatedAt: string;
}

export interface NotificationItem {
  id: string;
  recipientId: string;
  actorId: string;
  type:
    | 'contributor_invite'
    | 'contributor_accepted'
    | 'contributor_declined'
    | 'new_comment'
    | 'new_review'
    | 'new_follower'
    | 'project_featured';
  message: string;
  linkTo: string;
  isRead: boolean;
  createdAt: string;
}
