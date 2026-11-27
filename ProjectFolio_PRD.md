# PROJECTFOLIO
## Product Requirements Document (PRD)

**Product Name:** ProjectFolio  
**Tagline:** Build. Showcase. Get Discovered.  
**Product Category:** Student Project Showcase & Discovery Platform  
**Positioning:** Independent Technology Startup  
**Target Audience:** Engineering and Technology Students  
**Platform:** Responsive Web Application  
**Development Approach:** AI-Assisted Development  
**Database:** Supabase (PostgreSQL)  
**Business Model:** Freemium  

**Document Status:** Master PRD  
**Version:** 1.0

---

# 1. Executive Summary

ProjectFolio is a dedicated digital platform designed exclusively for students from engineering and technology-related academic backgrounds.

It provides a centralized ecosystem where students can showcase their academic projects, hackathon projects, research work, personal builds, technical innovations and open-source contributions.

Today, students build projects throughout their academic journeys, but their work often remains scattered across GitHub repositories, Google Drive folders, college presentations, hackathon websites and social media posts.

Many valuable projects never reach the audience they deserve. Team members may not receive proper recognition, and students often lack a structured way to receive feedback, discover other projects or connect with potential collaborators.

ProjectFolio aims to solve these problems by making student projects discoverable, contributors recognizable and technical collaboration easier.

It is not a general-purpose portfolio builder or a conventional social networking platform.

It is a focused ecosystem for engineering and technology students who build things.

# 2. Problem Statement

## 2.1 Problems faced by students

1. **Scattered project information:** Students maintain project details across multiple platforms.
2. **Limited visibility:** Good projects often remain within a college or hackathon.
3. **Lack of recognition:** Students who contribute to team projects may not receive proper attribution.
4. **Difficulty discovering projects:** There is no centralized discovery experience focused on engineering student projects.
5. **Limited feedback:** Students struggle to receive meaningful technical and community feedback.
6. **Portfolio limitations:** Traditional portfolios primarily focus on individuals rather than the actual projects and contributions.
7. **Collaboration difficulties:** Students find it difficult to discover teammates with complementary technical skills.
8. **Lost academic work:** Projects are frequently abandoned or forgotten after semester submissions and competitions.

## 2.2 Proposed Solution

ProjectFolio provides a unified platform where students can:

- Publish and showcase projects.
- Create technical profiles.
- Credit individual contributors.
- Discover projects built by other students.
- Receive technical and community reviews.
- Follow creators and bookmark projects.
- Find potential teammates.
- Build a permanent, discoverable record of their technical work.

# 3. Product Vision and Mission

## Vision

To become a leading project discovery and recognition ecosystem for engineering and technology students.

## Mission

To ensure that every meaningful student-built project gets an opportunity to be discovered, evaluated and recognized.

## Core Philosophy

**Projects should speak louder than profiles.**

ProjectFolio should prioritize actual work, meaningful contributions and technical creativity over follower counts or popularity.

# 4. Target Audience and Eligibility

## 4.1 Exclusive Target Audience

ProjectFolio is designed for students currently studying or previously enrolled in engineering and technology-related academic programs.

It is not intended to serve the general public as a general-purpose portfolio platform.

### Eligible academic backgrounds

- B.Tech
- B.E.
- M.Tech
- M.E.
- Diploma Engineering
- BCA
- MCA
- B.Sc. Computer Science
- B.Sc. Information Technology
- B.Sc. Data Science
- B.Sc. Artificial Intelligence
- B.Sc. Cybersecurity
- Other recognized technology and engineering-related programs.

The platform should support adding additional relevant programs through an administrator-managed education list.

## 4.2 Primary User Personas

### Persona 1: Engineering Student

Wants to showcase academic projects, assignments, practical implementations and personal builds.

### Persona 2: Hackathon Participant

Wants to publish hackathon projects, credit teammates and share outcomes.

### Persona 3: Developer

Wants to showcase software applications, websites, APIs, tools and open-source contributions.

### Persona 4: Research-Oriented Student

Wants to publish research projects, technical papers, prototypes and experiments.

### Persona 5: Student Founder

Wants to showcase startup prototypes, MVPs and innovative technical solutions.

### Persona 6: Student Collaborator

Wants to find projects that need developers, designers, researchers or other technical contributors.

### Persona 7: Student Reviewer

Wants to evaluate projects, provide feedback and help other students improve their work.

# 5. Product Goals

## Primary Goals

1. Create a centralized project showcase platform.
2. Make student-built projects discoverable.
3. Provide accurate contributor recognition.
4. Encourage technical feedback and learning.
5. Create opportunities for collaboration.
6. Build a strong student technology community.

## Secondary Goals

- Help students build credible technical portfolios.
- Encourage open-source participation.
- Improve project documentation.
- Help students discover emerging technologies.
- Create opportunities for mentorship and recruitment in future phases.

## Non-Goals

ProjectFolio will not initially be:

- A general social media platform.
- A college Learning Management System.
- A job portal.
- A code hosting service.
- A replacement for GitHub.
- A certificate-selling platform.
- A platform exclusively for one college.

# 6. User Roles and Permissions

## 6.1 Guest

A person who has not logged in.

Permissions:
- View public landing page.
- Explore public projects.
- Search projects.
- View public project details.
- View publicly visible profiles.
- Share project links.
- Register or log in.

Restrictions:
- Cannot publish projects.
- Cannot like or bookmark projects.
- Cannot comment or review.
- Cannot follow creators.

## 6.2 Registered Student

A verified platform member who has completed the required eligibility process.

Permissions:
- Create and manage profile.
- Publish projects.
- Edit own projects.
- Invite contributors.
- Accept or decline contributor invitations.
- Like and bookmark projects.
- Comment and review projects.
- Follow other students.
- Receive notifications.
- Report inappropriate content.

## 6.3 Project Contributor

A registered student recognized as a contributor to a project.

Permissions:
- Display accepted contribution on profile.
- View the associated project.
- Manage their own contributor invitation response.

Being a contributor does not automatically grant editing rights to the project.

## 6.4 Administrator

Responsible for platform management.

Permissions:
- Manage users.
- Manage categories and technologies.
- Review reports.
- Moderate inappropriate content.
- Suspend accounts when necessary.
- Feature selected projects.
- Manage platform-level settings.
- Review moderation activity.

# 7. Core Product Modules

## Module 1: Authentication and Registration

### Features

- Email and password registration.
- Email verification.
- Login and logout.
- Forgot password.
- Reset password.
- Google authentication (optional).
- Secure session management.
- Account deletion.
- Unique username.
- Eligibility declaration and academic verification.

### Registration Flow

1. User opens ProjectFolio.
2. Clicks Sign Up.
3. Enters email and password or uses Google authentication.
4. Verifies email.
5. Selects academic qualification.
6. Enters institution and current academic year.
7. Chooses a username.
8. Adds basic profile information.
9. Accepts platform terms.
10. Enters the platform.

### Eligibility Verification

The platform should collect:

- Full name.
- Email.
- Academic qualification.
- Institution name.
- Course or specialization.
- Current academic year or graduation year.

**Important:** Email verification confirms control of an email address, not student status. Student eligibility should be handled through an appropriate verification process.

For the MVP, allow students to declare their academic information and introduce manual or document-based verification later if needed. Do not require institutional email addresses because many eligible students use personal email accounts.

## Module 2: Student Profile

Every registered student receives a public profile.

### Profile Information

- Profile photograph.
- Full name.
- Unique username.
- Professional headline.
- Short biography.
- Academic qualification.
- Institution.
- Specialization.
- Current academic year or graduation year.
- Location (optional).
- Technical skills.
- Interests.
- Social links.
- GitHub profile.
- LinkedIn profile.
- Personal website.

### Profile Sections

1. Overview.
2. Projects.
3. Contributions.
4. Skills and Technologies.
5. Achievements.
6. Activity.

### Profile Statistics

- Total projects.
- Total accepted contributions.
- Total followers.
- Total following.
- Project views (where available).
- Total bookmarks received (if made public by product design).

### Profile Visibility

- Public.
- Private.

Public profiles should be discoverable. Private profiles should not appear in public discovery.

## Module 3: Project Creation and Publishing

This is the core feature of ProjectFolio.

Students should be able to publish projects without requiring a GitHub repository.

### Project Information

**Basic Details**
- Project title.
- Project slug.
- Short tagline.
- Project description.
-Demos 
-Video
- Cover image.
- Gallery images.

**Problem and Solution**
- Problem statement.
- Proposed solution.
- Target audience.
- How the project works.

**Technical Information**
- Technologies used.
- Programming languages.
- Frameworks.
- Tools.
- APIs.
- Database technologies.

**Project Links**
- GitHub repository (optional).
- Live demo (optional).
- Documentation (optional).
- Video demonstration (optional).
- Research paper (optional).

**Classification**
- Category.
- Project type.
- Project status.
- Academic context (optional).

### Project Types

- Academic Project.
- Mini Project.
- Major Project.
- Hackathon Project.
- Ideathon Project.
- Research Project.
- Personal Project.
- Startup Prototype.
- Open Source Project.
- Team Project.
- Other.

##Participation & Achievements 
can add where this project was showcased or why this project was made and what where the positions 

### Project Status

- Idea.
- In Development.
- Prototype.
- Completed.
- Looking for Contributors.
- Open Source.
- Archived.

### Project Visibility

- Public: Visible in discovery and public pages.
- Unlisted: Accessible through its direct link but excluded from public discovery.
- Private: Accessible only to authorized users.

### Project Actions

- Save as draft.
- Preview.
- Publish.
- Edit.
- Archive.
- Delete.
- Share.

### Important Rule

A student should be able to publish a project even if it does not have a GitHub repository, live website or public demonstration.

The platform should encourage complete documentation without making external links mandatory.

## Module 4: Contributor Recognition System

One of ProjectFolio's most important differentiators.

A project can have multiple contributors, and each contributor should receive proper recognition.

### Contributor Invitation Flow

1. Project owner opens project management.
2. Selects Add Contributor.
3. Searches for a registered student by username or enters an email address.
4. Selects a contributor role.
5. Adds a contribution description.
6. Sends an invitation.
7. The invited student receives a notification.
8. Student accepts or declines.
9. Accepted contributions appear on the project and contributor profiles.

### Suggested Contributor Roles

- Project Lead.
- Frontend Developer.
- Backend Developer.
- Full-Stack Developer.
- UI/UX Designer.
- Researcher.
- Data Scientist.
- Machine Learning Engineer.
- AI Engineer.
- Hardware Engineer.
- IoT Developer.
- Cybersecurity Researcher.
- Documentation.
- Testing and QA.
- Marketing.
- Other.

### Contributor Permissions

- Only the project owner can manage project details.
- Contributors cannot edit a project by default.
- Contributor recognition becomes public only after acceptance.
- Pending invitations remain private.
- Contributors can remove their own association where appropriate.
- Project owners cannot falsely mark an invitation as accepted.

## Module 5: Project Discovery and Exploration

A dedicated discovery experience is essential.

### Explore Page

Display projects in a clean card-based layout.

### Search

Users should be able to search by:

- Project title.
- Project description.
- Technologies.
- Category.
- Creator username.
- Project type.

### Filters

- Category.
- Project type.
- Technology.
- Programming language.
- Project status.
- Institution (optional).
- Date published.
- Team or individual project.

### Sorting

- Latest.
- Recently updated.
- Most viewed.
- Most liked.
- Most bookmarked.

### Discovery Collections

- Latest Projects.
- Featured Projects.
- Trending Projects.
- Hackathon Projects.
- Research Projects.
- AI and Machine Learning.
- Web Development.
- App Development.
- Open Source Projects.
- Student Innovations.

Do not allow popularity to become the only discovery mechanism. Provide space for new and less-known projects.

## Module 6: Project Detail Page

Each published project receives a dedicated public URL.

Example:

`projectfolio.com/project/project-name`

### Page Layout

1. Project cover image.
2. Project title.
3. Short tagline.
4. Project category.
5. Project status.
6. Creator information.
7. Project overview.
8. Problem statement.
9. Proposed solution.
10. Features.
11. How it works.
12. Technology stack.
13. Project gallery.
14. GitHub/demo/documentation links.
15. Contributor list.
16. Technical reviews.
17. Community reviews.
18. Comments.
19. Related projects.

### Actions

- Like.
- Bookmark.
- Share.
- Review.
- Comment.
- Report.

## Module 7: Reviews and Ratings

ProjectFolio should support two separate types of reviews.

### A. Technical Review

For students who want to evaluate the technical quality of a project.

Suggested criteria:

- Code Quality.
- Architecture.
- Implementation.
- Performance.
- Security.
- Maintainability.
- Documentation.

### B. Community Review

For evaluating the overall value and experience of a project.

Suggested criteria:

- Innovation.
- Usefulness.
- Problem Solving.
- User Experience.
- Presentation.
- Overall Impression.

### Review Rules

- One review per user per project per review type.
- Users can edit their own reviews.
- Users can delete their own reviews.
- Project owners cannot review their own projects.
- Reviewers must be authenticated students.
- Ratings must follow a consistent scale.
- Display technical and community ratings separately.
- Provide a report option for abusive reviews.

Reviews represent user opinions, not independently verified technical certifications.

## Module 8: Social Interaction

### Features

**Likes**
- Students can like projects.
- One like per user per project.
- Students can remove likes.

**Bookmarks**
- Save projects for later.
- Bookmarks remain private.
- Create a dedicated saved projects page.

**Comments**
- Comment on projects.
- Reply to comments.
- Edit own comments.
- Delete own comments.
- Report inappropriate comments.

**Following**
- Follow other students.
- Unfollow students.
- View follower and following lists.
- Discover projects from followed creators.

## Module 9: Notifications

Create an in-app notification system.

### Notification Types

- Contributor invitation received.
- Contributor invitation accepted.
- Contributor invitation declined.
- New comment.
- New reply.
- New review.
- New follower.
- Project featured.
- Important account updates.

### Notification Features

- Read/unread state.
- Mark as read.
- Mark all as read.
- Notification history.
- Notification preferences.

Email notifications can be added in a later development phase.

## Module 10: Student Dashboard

Every logged-in student receives a personalized dashboard.

### Dashboard Sections

**Overview**
- Welcome message.
- Profile completion.
- Project count.
- Contribution count.
- Recent activity.

**My Projects**
- Published projects.
- Draft projects.
- Archived projects.
- Project management actions.

**My Contributions**
- Accepted contributions.
- Pending invitations.
- Declined invitations.

**Saved Projects**
- Bookmarked projects.

**Notifications**
- Recent notifications.

**Analytics**
- Project views.
- Likes.
- Bookmarks.
- Outbound link clicks, where tracked.

## Module 11: Project Analytics

Basic analytics should be available initially, with advanced analytics introduced later.

### Basic Analytics

- Total project views.
- Total likes.
- Total bookmarks.
- Total comments.
- Total reviews.

### Advanced Analytics (Future)

- Unique visitors.
- Daily and weekly views.
- Traffic sources.
- Outbound clicks.
- Project engagement trends.

Analytics should respect privacy and avoid exposing personal visitor information.

## Module 12: Collaboration Opportunities

A future module that allows students to find teammates.

### Features

- Create collaboration opportunity.
- Select project.
- Define required roles.
- Define required skills.
- Add project description.
- Specify time commitment.
- Specify remote or on-site preference.
- Receive applications.
- Accept or reject applications.
- Close opportunity.

### Example

A student publishes an AI-powered application and selects:

**Looking for Contributors**

Required:
- 1 Frontend Developer.
- 1 Machine Learning Developer.
- 1 UI/UX Designer.

Other students can apply through the platform.

This feature should be developed after the core project showcase experience is stable.

## Module 13: Admin and Moderation

### Admin Dashboard

- Total users.
- Total projects.
- Published projects.
- Pending reports.
- Suspended accounts.
- Featured projects.
- Recent platform activity.

### User Management

- View users.
- Search users.
- Suspend accounts.
- Restore accounts.
- Review reported profiles.

### Project Management

- View projects.
- Feature projects.
- Remove inappropriate projects.
- Archive content when required.
- Review reported projects.

### Category Management

- Add categories.
- Edit categories.
- Disable categories.
- Manage technologies.

### Moderation

- Review reports.
- Record moderation decisions.
- Track moderator actions.
- Maintain an audit log.

# 8. Website Sitemap

## Public Pages

- `/` — Landing Page
- `/explore` — Explore Projects
- `/projects/[slug]` — Project Details
- `/u/[username]` — Student Profile
- `/categories` — Project Categories
- `/categories/[slug]` — Category Projects
- `/about` — About ProjectFolio
- `/how-it-works` — How It Works
- `/guidelines` — Community Guidelines
- `/privacy` — Privacy Policy
- `/terms` — Terms and Conditions
- `/contact` — Contact

## Authentication Pages

- `/login`
- `/signup`
- `/forgot-password`
- `/reset-password`
- `/verify-email`
- `/onboarding`

## Student Dashboard

- `/dashboard`
- `/dashboard/projects`
- `/dashboard/projects/new`
- `/dashboard/projects/[id]/edit`
- `/dashboard/contributions`
- `/dashboard/bookmarks`
- `/dashboard/notifications`
- `/dashboard/settings`
- `/dashboard/analytics`

## Future Collaboration Pages

- `/opportunities`
- `/opportunities/[id]`
- `/dashboard/opportunities`
- `/dashboard/applications`

## Admin Pages

- `/admin`
- `/admin/users`
- `/admin/projects`
- `/admin/categories`
- `/admin/technologies`
- `/admin/reports`
- `/admin/featured`

# 9. User Flows

## Flow 1: New Student Registration

Landing Page → Sign Up → Email Verification → Academic Information → Username Selection → Profile Setup → Dashboard.

## Flow 2: Publish Project

Dashboard → My Projects → Create Project → Enter Details → Add Technologies → Upload Media → Add Contributors → Preview → Publish.

## Flow 3: Contributor Recognition

Project Owner → Add Contributor → Search Student → Select Role → Send Invitation → Notification → Contributor Accepts → Public Attribution.

## Flow 4: Discover Projects

Explore → Search → Apply Filters → Open Project → View Details → Like/Bookmark/Review.

## Flow 5: Review Project

Open Project → Technical or Community Review → Select Ratings → Add Feedback → Submit → Review Displayed.

## Flow 6: Find Collaborators (Future)

Explore Opportunities → Select Opportunity → View Requirements → Apply → Project Owner Reviews Application → Decision Notification.

# 10. UI/UX Design Requirements

## 10.1 Design Direction

ProjectFolio should look like a premium, modern technology platform.

The interface should communicate:

- Innovation.
- Technical credibility.
- Simplicity.
- Professionalism.
- Community.
- Discovery.

Avoid making the platform look like a generic college management portal or a social media clone.

## 10.2 Visual Theme

**Primary direction:** Dark-first SaaS interface with a light theme option.

### Color Palette

| Element | Color |
|---|---|
| Main Background | #0B1020 |
| Secondary Background | #111827 |
| Card Background | #151F32 |
| Primary Accent | #6366F1 |
| Secondary Accent | #38BDF8 |
| Main Text | #F8FAFC |
| Muted Text | #94A3B8 |
| Border | #263244 |
| Success | #22C55E |
| Warning | #F59E0B |
| Error | #EF4444 |

### Typography

- Primary: Inter or Geist.
- Headings: Semi-bold or bold.
- Body: Regular.
- Labels: Medium.

### Components

- Rounded project cards.
- Clean navigation.
- Subtle shadows.
- Minimal gradients.
- Carefully used glassmorphism.
- Consistent spacing.
- Clear typography.
- Accessible contrast.
- Consistent icons using Lucide.

## 10.3 Landing Page

### Section 1: Navbar

- ProjectFolio logo.
- Explore.
- Categories.
- About.
- Log In.
- Join ProjectFolio.

### Section 2: Hero

Headline:

**Your Projects Deserve to Be Discovered.**

Supporting text:

A dedicated space for engineering and technology students to showcase their work, get recognized and connect with fellow builders.

Primary CTA: Explore Projects.

Secondary CTA: Showcase Your Project.

### Section 3: Featured Projects

Display selected projects using attractive cards.

### Section 4: How It Works

1. Build.
2. Showcase.
3. Get Recognized.
4. Discover and Connect.

### Section 5: Explore Categories

- AI and Machine Learning.
- Web Development.
- App Development.
- Data Science.
- Cybersecurity.
- IoT and Robotics.
- Electronics.
- Research and Innovation.
- Other Technical Domains.

### Section 6: Why ProjectFolio?

Explain project visibility, contributor recognition, meaningful reviews and collaboration.

### Section 7: Featured Student Creators

Display selected student profiles.

### Section 8: Final CTA

**Have something you've built? Give it a place to be discovered.**

### Section 9: Footer

- About.
- Explore.
- Community Guidelines.
- Privacy.
- Terms.
- Contact.
- Social links.

## 10.4 Explore Page

- Search bar.
- Category filters.
- Technology filters.
- Project-type filters.
- Status filters.
- Sort dropdown.
- Responsive project grid.
- Pagination or load more.
- Empty state.
- Loading skeletons.

## 10.5 Project Card

Each card should contain:

- Project cover image.
- Project title.
- Tagline.
- Category.
- Project status.
- Creator information.
- Technology tags.
- Like count.
- Bookmark action.

## 10.6 Project Detail Page

Use a structured layout with clear content hierarchy, media gallery, contributor section, external links and review sections.

## 10.7 Dashboard

Use a modern sidebar on desktop and responsive navigation on mobile.

Dashboard should prioritize useful information rather than decorative charts.

## 10.8 Mobile Experience

- Mobile-first responsive layouts.
- Collapsible filters.
- Touch-friendly controls.
- Optimized image loading.
- Responsive project cards.
- Accessible navigation.
- No horizontal overflow.

# 11. Technical Architecture

## Recommended Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js |
| UI Framework | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Components | shadcn/ui |
| Icons | Lucide React |
| Backend Services | Next.js server-side logic |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| File Storage | Supabase Storage |
| Validation | Zod |
| Forms | React Hook Form |
| Version Control | GitHub |
| Deployment | Vercel or suitable alternative |

## Architecture Overview

Browser → Next.js Application → Server-side Validation and Authorization → Supabase Auth, PostgreSQL and Storage.

### Architecture Principles

- Reusable components.
- Modular feature structure.
- Type-safe development.
- Server-side validation.
- Secure authentication.
- Database-level constraints.
- Row Level Security.
- Environment-based configuration.
- Maintainable code.
- Responsive performance.

Google AI Studio can assist with implementation and code generation. It should not be treated as the production database or application hosting provider.

# 12. Database Design

The database should use PostgreSQL through Supabase.

All primary tables should use UUID identifiers unless there is a clear reason otherwise.

## 12.1 profiles

Stores student profile information.

| Column | Type |
|---|---|
| id | UUID, references auth.users |
| username | TEXT, UNIQUE |
| full_name | TEXT |
| headline | TEXT |
| bio | TEXT |
| avatar_url | TEXT |
| education | TEXT |
| institution | TEXT |
| specialization | TEXT |
| academic_year | TEXT |
| graduation_year | INTEGER |
| location | TEXT |
| visibility | TEXT |
| created_at | TIMESTAMPTZ |
| updated_at | TIMESTAMPTZ |

## 12.2 projects

Stores project information.

| Column | Type |
|---|---|
| id | UUID |
| owner_id | UUID |
| slug | TEXT, UNIQUE |
| title | TEXT |
| tagline | TEXT |
| description | TEXT |
| problem_statement | TEXT |
| solution | TEXT |
| how_it_works | TEXT |
| category_id | UUID |
| project_type | TEXT |
| status | TEXT |
| visibility | TEXT |
| cover_image_url | TEXT |
| github_url | TEXT |
| demo_url | TEXT |
| documentation_url | TEXT |
| published_at | TIMESTAMPTZ |
| created_at | TIMESTAMPTZ |
| updated_at | TIMESTAMPTZ |

## 12.3 categories

- id
- name
- slug
- description
- is_active
- created_at

## 12.4 technologies

- id
- name
- slug
- category
- created_at

## 12.5 project_technologies

- id
- project_id
- technology_id

## 12.6 project_contributors

- id
- project_id
- user_id
- invited_email
- role
- contribution_description
- invitation_status
- invited_by
- invited_at
- accepted_at

## 12.7 project_media

- id
- project_id
- media_url
- media_type
- alt_text
- display_order
- created_at

## 12.8 reviews

- id
- project_id
- reviewer_id
- review_type
- overall_rating
- feedback
- created_at
- updated_at

## 12.9 review_ratings

- id
- review_id
- criterion
- rating

## 12.10 comments

- id
- project_id
- user_id
- parent_id
- content
- created_at
- updated_at

## 12.11 project_likes

- id
- project_id
- user_id
- created_at

## 12.12 bookmarks

- id
- project_id
- user_id
- created_at

## 12.13 follows

- id
- follower_id
- following_id
- created_at

## 12.14 notifications

- id
- recipient_id
- actor_id
- notification_type
- entity_type
- entity_id
- is_read
- created_at

## 12.15 reports

- id
- reporter_id
- target_type
- target_id
- reason
- description
- status
- moderator_id
- created_at
- resolved_at

## 12.16 project_views

- id
- project_id
- visitor_identifier
- viewed_at
- referrer

## 12.17 collaboration_opportunities (Future)

- id
- project_id
- owner_id
- title
- description
- required_role
- required_skills
- work_mode
- time_commitment
- status
- created_at
- updated_at

## 12.18 collaboration_applications (Future)

- id
- opportunity_id
- applicant_id
- message
- status
- created_at
- updated_at

## 12.19 subscriptions (Future)

- id
- user_id
- plan
- status
- provider
- provider_subscription_id
- started_at
- expires_at

### Important Database Constraints

- Username must be unique.
- Project slug must be unique.
- One like per user per project.
- One bookmark per user per project.
- One follow relationship per follower/following pair.
- Users cannot follow themselves.
- One review per user per project per review type.
- Rating values must remain within the selected scale.
- A contributor invitation must have a valid status.
- Duplicate pending invitations should be prevented.
- Only accepted contributor relationships should be displayed publicly.
- Project owners must be authorized to manage their own projects.

The above is a logical schema. Before production, define foreign keys, indexes, cascading behavior, check constraints, migration scripts and RLS policies explicitly.

# 13. Security and Privacy Requirements

Security is a core requirement, not an optional improvement.

## Authentication

- Use Supabase Auth.
- Protect authenticated routes.
- Validate sessions.
- Handle account deletion safely.

## Database Security

- Enable Row Level Security on user-accessible tables.
- Restrict profile editing to the profile owner.
- Restrict project editing to the project owner.
- Restrict bookmarks to their owner.
- Restrict notifications to their recipient.
- Restrict contributor invitation responses to the invited user.
- Restrict moderation actions to authorized administrators.

## Storage Security

- Validate uploaded file types.
- Restrict file sizes.
- Use secure storage policies.
- Prevent unauthorized file modification.
- Avoid public exposure of private files.

## Application Security

- Validate inputs server-side.
- Sanitize user-generated content.
- Protect against common injection and cross-site scripting risks.
- Use secure environment variables.
- Never expose Supabase service-role keys in frontend code.
- Rate-limit sensitive operations.
- Keep moderation and administrative actions auditable.

## Privacy

- Do not publicly expose private profiles.
- Do not expose private projects.
- Do not expose pending contributor invitations.
- Keep bookmarks private.
- Provide appropriate account and data deletion options.

# 14. Non-Functional Requirements

## Performance

- Fast initial page loading.
- Optimized image delivery.
- Pagination for large lists.
- Efficient database queries.
- Appropriate database indexes.
- Lazy loading where appropriate.

## Scalability

- Modular architecture.
- Efficient relationships.
- Search that can evolve over time.
- Background processing for expensive operations when required.

## Accessibility

- Keyboard navigation.
- Clear focus states.
- Accessible labels.
- Adequate contrast.
- Reduced-motion support.
- Semantic page structure.

## Reliability

- Proper error handling.
- Form validation.
- Loading states.
- Empty states.
- Retry mechanisms for appropriate failed operations.
- Backup and recovery planning.

# 15. Freemium Business Model

ProjectFolio should initially prioritize building a useful student community.

## Free Plan

- Public student profile.
- Basic project publishing.
- Project discovery.
- Contributor recognition.
- Likes.
- Bookmarks.
- Comments.
- Technical reviews.
- Community reviews.
- Basic project statistics.

## ProjectFolio Pro (Future)

Possible premium features:

- Advanced project analytics.
- Profile customization.
- Portfolio export.
- Advanced project insights.
- Custom profile themes.
- Additional presentation features.

## Other Revenue Opportunities

- Featured project promotion.
- Institutional project showcases.
- Sponsored technical challenges.
- Recruitment partnerships.
- Organization-level showcases.

### Monetization Principle

Do not paywall essential project publishing, discovery or contributor recognition.

The platform must remain useful to students without requiring payment.

# 16. MVP Scope

The MVP must focus on the core product experience.

## Phase 1: Foundation

- Project setup.
- Next.js configuration.
- Supabase connection.
- Database initialization.
- Authentication.
- Basic design system.
- Responsive navigation.

## Phase 2: Student Profiles

- Registration and onboarding.
- Academic information.
- Profile editing.
- Public profiles.
- Profile visibility.

## Phase 3: Project Management

- Create projects.
- Edit projects.
- Draft and publish.
- Upload images.
- Select categories.
- Add technologies.
- Project status.
- Project visibility.
- Project detail pages.

## Phase 4: Discovery

- Explore page.
- Search.
- Category filters.
- Technology filters.
- Project-type filters.
- Sorting.
- Pagination.

## Phase 5: Recognition and Community

- Contributor invitations.
- Contributor acceptance.
- Contributor profile sections.
- Likes.
- Bookmarks.
- Reviews.
- Comments.
- Notifications.

## Phase 6: Administration and Launch

- Admin dashboard.
- Report management.
- Basic moderation.
- Security testing.
- Responsive testing.
- Production deployment.

# 17. Future Development Roadmap

## Phase 2: Growth

- Advanced project analytics.
- Improved search.
- Email notifications.
- Student activity feed.
- Achievement system.
- Profile customization.
- Project recommendations.

## Phase 3: Collaboration

- Collaboration opportunities.
- Student applications.
- Team discovery.
- Mentorship.
- Technical communities.

## Phase 4: Ecosystem

- Institutional showcases.
- Sponsored challenges.
- Recruitment partnerships.
- Premium analytics.
- Portfolio export.
- Custom domains.

# 18. Success Metrics

ProjectFolio should measure product value rather than just registrations.

### Acquisition

- New student registrations.
- Verified email accounts.
- Eligible student onboarding completion.

### Activation

- Percentage of students publishing their first project.
- Time taken to publish the first project.
- Profile completion rate.

### Engagement

- Projects viewed.
- Projects bookmarked.
- Reviews submitted.
- Comments submitted.
- Contributor invitations sent and accepted.

### Retention

- Weekly active students.
- Monthly active students.
- Repeat project publishing.
- Returning project viewers.

### Quality

- Percentage of projects with complete documentation.
- Contributor invitation acceptance rate.
- Report resolution time.
- Student satisfaction.

# 19. Testing Requirements

Before launch, test the following:

## Authentication

- Registration.
- Login.
- Logout.
- Email verification.
- Password reset.
- Unauthorized access.

## Profiles

- Profile creation.
- Profile editing.
- Username uniqueness.
- Public/private visibility.

## Projects

- Project creation.
- Draft saving.
- Publishing.
- Editing.
- Archiving.
- Deletion.
- Media upload.
- External links.

## Contributors

- Invitation creation.
- Invitation notification.
- Accept and decline.
- Duplicate invitation prevention.
- Unauthorized acceptance prevention.
- Correct public attribution.

## Community

- Like and unlike.
- Bookmark and remove bookmark.
- Comment and reply.
- Review creation.
- Review editing.
- Duplicate review prevention.
- Reporting.

## Security

- RLS policies.
- Unauthorized database access.
- Storage access.
- Admin authorization.
- Private content visibility.

## Responsive Design

- Desktop.
- Tablet.
- Mobile.
- Navigation.
- Forms.
- Project cards.
- Project detail pages.

# 20. Risks and Mitigation

| Risk | Mitigation |
|---|---|
| Low initial user adoption | Start with engineering colleges and student communities |
| Low-quality project submissions | Provide structured publishing templates |
| Fake contributor claims | Require contributor acceptance |
| Spam and abuse | Reporting and moderation |
| Poor discovery | Search, filters and curated collections |
| High infrastructure costs | Start with free tiers and monitor usage |
| Privacy problems | RLS and careful visibility rules |
| Overcomplicated MVP | Build in clearly defined phases |

# 21. Product Development Principles

All future development should follow these principles:

1. Student-first product decisions.
2. Project-first discovery.
3. Contributor recognition must be reliable.
4. GitHub should never be mandatory.
5. Mobile responsiveness is essential.
6. Accessibility should be considered from the beginning.
7. Security must be implemented at the database and application levels.
8. Prefer simple, maintainable architecture.
9. Build and test features incrementally.
10. Avoid adding features that distract from the core product.

# 22. Final Product Definition

ProjectFolio is a dedicated project showcase, discovery and recognition platform exclusively for engineering and technology students.

It gives students a structured space to document their work, showcase their technical abilities, recognize teammates, receive feedback and discover opportunities to collaborate.

Unlike traditional portfolios that focus primarily on individuals, ProjectFolio puts actual projects and meaningful contributions at the center.

**Build. Showcase. Get Discovered.**

**ProjectFolio — Where Student Innovation Finds Its Place.**

---

# APPENDIX A: DEVELOPMENT INSTRUCTIONS FOR AI CODING PLATFORMS

This PRD is the master source of truth for ProjectFolio.

When implementing the product using Google AI Studio or another AI-assisted coding platform, follow these rules:

1. Read and understand the complete PRD before implementation.
2. Do not change the target audience: the platform is exclusively for engineering and technology students.
3. Do not introduce unrelated general social networking features.
4. Do not remove or simplify core requirements without explaining the trade-off.
5. Use Next.js, React, TypeScript, Tailwind CSS and Supabase.
6. Use Supabase for authentication, PostgreSQL database and storage.
7. Implement Row Level Security for all sensitive data.
8. Never expose service-role credentials in frontend code.
9. Create reusable components and maintain a modular folder structure.
10. Make the application fully responsive.
11. Follow the defined dark-first visual design direction.
12. Implement one development phase at a time.
13. Do not generate the entire application in one unverified step.
14. After each phase, test the implementation before moving forward.
15. Use realistic sample content during development, clearly separated from production data.
16. Do not claim a feature is complete until its frontend, backend, database and authorization behavior have been tested.
17. Maintain consistent naming across database tables, API functions, components and routes.
18. Document database changes through migrations.
19. Ask for clarification when a requirement conflicts with this PRD rather than silently changing it.
20. Prioritize a working, secure MVP over unnecessary complexity.

**Implementation Priority:**

Foundation → Authentication → Student Profiles → Project Management → Discovery → Contributor Recognition → Reviews and Community → Notifications → Administration → Launch.

**Final instruction:** Every feature must contribute to ProjectFolio's central mission: helping engineering and technology students showcase meaningful work and receive recognition for what they build.
