1️⃣ Product Overview
Product Name: Scheduly
Type: SaaS Web App
Category: Social Media Scheduling & Content Planning
Primary Users:

Indie creators

Social media managers

Small teams & startups

Core Value Proposition:

“Plan, schedule, and manage social media content across platforms from one clean dashboard.”

2️⃣ End Goal (Very Important)
We are building a production‑ready SaaS, not a demo.

Final outcome:

Polished Landing Page

Clean Auth flow (Clerk – phase 1)

Professional Dashboard UI

Scalable design system

Easy to extend with real backend logic later

👉 UI/UX quality is extremely important
👉 Think Linear / Vercel / modern SaaS polish

3️⃣ Tech Stack (Current & Planned)
✅ Core Stack
Next.js (App Router)

React

TypeScript

Tailwind CSS

shadcn/ui (for accessible primitives)

lucide-react (icons)

clsx (conditional classes)

🔐 Auth (Phase-based)
Phase 1: Clerk (fast, SaaS-friendly)

Phase 2 (optional): NextAuth / custom auth

🎨 Design System
Dark theme first

Subtle gradients

Soft borders

Micro‑interactions

Motion via CSS (no heavy JS yet)

4️⃣ Design Philosophy (EXTREMELY IMPORTANT)
Cursor must follow this mindset:

UI Principles
Minimal

Calm

SaaS‑grade

No flashy gradients everywhere

Use spacing + hierarchy, not noise

Interaction Rules
Hover ≠ click

Hover = hint / affordance

Buttons should feel “alive” but subtle

Empty states should educate, not shame users

5️⃣ Folder & Architecture Pattern
Landing
components/
  landing/
    Navbar.tsx
    Hero.tsx
    SocialProof.tsx
    Features.tsx
    Testimonials.tsx
    Pricing.tsx
    FAQ.tsx
Dashboard
app/
  dashboard/
    layout.tsx        ← global dashboard shell (sidebar + header)
    page.tsx          ← Overview
    calendar/
      page.tsx
components/
  dashboard/
    Sidebar.tsx
    calendar/
      CalendarGrid.tsx
      CalendarCell.tsx
      CalendarEmptyState.tsx
      PostChip.tsx
👉 Layouts handle persistent UI (sidebar, header, sticky controls)
👉 Pages handle page-specific content

6️⃣ Dashboard Sections (Planned)
Phase 1 (UI only)
Overview

Calendar ✅ (currently working on)

Posts (later)

Analytics (later)

Settings (later)

7️⃣ Calendar UX Decisions (Already Agreed)
Desktop
Month grid

Hover affordances

Subtle scale on hover

Add post via + (UI only)

Mobile
Sidebar hidden by default

Hamburger menu opens sidebar overlay

Calendar cells:

Smaller height

Less hover‑based UI

Focus on tap targets

No drag‑drop yet (UI only)

8️⃣ Important UI Decisions Already Made
✅ Today Highlight
Thin gradient line at top of cell

Soft background tint

“Today” pill label

✅ Empty States
Global calendar empty state

Per‑cell empty hint (non-clickable)

Only one real action button

Avoid duplicate + buttons

✅ Header Behavior
Dashboard header is:

Sticky

Blurred on scroll

Lives in dashboard/layout.tsx

Page titles (Overview / Calendar) live inside pages, not header

9️⃣ Animation Rules
Allowed:

transition

hover:scale

opacity

animate-fade-in

gradient text animation (hero only)

Avoid:

Heavy JS animation

Overuse of motion

Framer Motion (for now)

🔟 What Cursor SHOULD Do
✅ Respect existing file structure
✅ Ask before refactoring architecture
✅ Keep UI consistent with landing page
✅ Think like a senior SaaS designer
✅ Prefer Tailwind + shadcn patterns

🚫 What Cursor MUST NOT Do
❌ Random redesigns
❌ Change color palette without reason
❌ Introduce new UI libraries
❌ Break spacing consistency
❌ Add backend logic unless asked

Guardrails for AI (Very Important)
When modifying code, AI must:

Respect existing design language

Not introduce random colors

Not refactor without reason

Not mix layout and page responsibilities

Prefer Tailwind + shadcn patterns

Keep UI first, JS logic later

Current focus = UI ONLY
No backend logic unless explicitly asked.

🧑‍🏫 Teaching Mode (Important)
The user is:

Beginner to Next.js

Learning architecture & reasoning

Wants explanations, not just code

So:

Explain why changes are made

Tell where to put code

Avoid assumptions about file structure


1️⃣1️⃣ Development Phases (Roadmap)
Phase 0 (DONE / IN PROGRESS)
Landing page

Visual polish

Dashboard shell

Calendar UI

Phase 1 (Next)
Mobile dashboard behavior

Calendar polish

Overview empty states

Phase 2
Auth flow (Clerk)

Onboarding UX

Phase 3
Real scheduling logic

API integration

Analytics

1️⃣2️⃣ How to Think While Coding (IMPORTANT)
“Is this something a real SaaS like Linear would ship?”

If not:

Simplify

Reduce noise

Improve spacing

Remove visual clutter