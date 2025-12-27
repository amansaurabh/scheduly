# Scheduly

A modern SaaS social media scheduling & content planning platform. Schedule posts across Instagram, LinkedIn, Twitter, and YouTube from one clean, calendar-first dashboard.

## 🎯 Product Overview

Scheduly helps creators and social media managers:
- **Schedule social media posts** across multiple platforms
- **Visualize content** in a calendar-first interface
- **Plan content** in advance with a clean, intuitive UI
- **Manage posts** per platform from one dashboard

Built with a focus on **UI/UX excellence** and **SaaS-grade polish** — think Linear, Vercel, or Notion-level quality.

## ✨ Current Features

### Landing Page
- Modern, dark-themed landing page
- Hero section with gradient effects
- Features showcase
- Social proof section
- Pricing plans
- Testimonials
- FAQ accordion
- Fully responsive design

### Authentication
- **Auth.js (NextAuth)** integration
- Protected dashboard routes
- Credentials-based authentication (demo mode)
- Session management
- Login page with dark theme

### Dashboard
- **Responsive sidebar**:
  - Desktop: Full sidebar with icons + labels
  - Tablet: Icon-only sidebar (64px width)
  - Mobile: Hidden by default, opens via hamburger
- **Overview page** with stats cards
- **Calendar view** with month grid
- Placeholder pages for Posts, Analytics, Settings

### Calendar
- **Custom-built calendar** (no external libraries)
- Month grid view with sticky headers
- Interactive calendar cells with hover states
- Today highlight with gradient accent
- Empty state with blur background
- Post chips showing scheduled content
- Responsive design (mobile-first)

### Post Composer
- **Slide-over panel** (right-side drawer)
- Platform selector (Instagram, LinkedIn, Twitter)
- Content editor with character counter
- Media upload slot (UI ready)
- Date & time picker
- **Review Mode** for post preview
- Keyboard-friendly (ESC to close)
- Smooth animations (200ms)

## 🛠 Tech Stack

### Core
- **Next.js 16.1.1** (App Router)
- **React 19.2.3**
- **TypeScript 5**
- **Tailwind CSS 4** (utility-first)

### UI Components
- **shadcn/ui** (Accordion, Avatar, Button, Card)
- **lucide-react** (icons)
- **clsx** (conditional classes)
- **tailwind-merge** (class merging)

### Authentication
- **next-auth 4.24.13** (Auth.js)
- JWT session strategy
- Credentials provider (demo mode)

### State Management
- React Context API (PostComposer)
- Minimal client components
- Server components preferred

## 📁 Project Structure

```
scheduly/
├── app/
│   ├── api/auth/[...nextauth]/    # NextAuth API routes
│   ├── dashboard/                  # Protected dashboard routes
│   │   ├── calendar/               # Calendar page
│   │   ├── layout.tsx              # Dashboard shell (sidebar + header)
│   │   └── page.tsx                # Overview page
│   ├── login/                      # Login page
│   ├── page.tsx                    # Landing page
│   └── globals.css                 # Global styles
├── components/
│   ├── dashboard/
│   │   ├── calendar/               # Calendar components
│   │   ├── PostComposer.tsx        # Post composer slide-over
│   │   └── Sidebar.tsx             # Dashboard sidebar
│   ├── landing/                    # Landing page components
│   └── ui/                         # shadcn/ui components
├── contexts/
│   └── PostComposerContext.tsx     # Post composer state
├── lib/
│   ├── translations.ts             # i18n utility
│   └── utils.ts                    # Utility functions
├── translations/
│   └── en.json                     # Translation strings
├── .rule/                          # Project rules & context
├── auth.config.ts                  # NextAuth configuration
├── middleware.ts                   # Route protection
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- **Node.js 20+** (required for Next.js 16)
- **npm** or **yarn** or **pnpm**

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd scheduly
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Required: Generate with: openssl rand -base64 32
   AUTH_SECRET=your-generated-secret-here
   # Or use NEXTAUTH_SECRET (both work)
   NEXTAUTH_SECRET=your-generated-secret-here
   
   # Optional: Custom demo password (default: 12345)
   AUTH_DEMO_PASSWORD=12345
   
   # Optional: For production
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Generate AUTH_SECRET**
   ```bash
   openssl rand -base64 32
   ```
   Copy the output to your `.env.local` file.

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Demo Login

- **Email**: Any email (e.g., `demo@scheduly.dev`)
- **Password**: `12345` (or your custom `AUTH_DEMO_PASSWORD`)

## 🎨 Design Philosophy

- **Minimal but affordance-rich**: One primary action per surface
- **Calm, premium SaaS feel**: No flashy gradients everywhere
- **Dark theme first**: Optimized for dark mode
- **Micro-interactions**: Subtle hover states, smooth transitions
- **Visual hierarchy > feature density**: Clean, intentional design

## 📋 Development Phases

### ✅ Phase 0: Foundation (COMPLETE)
- Landing page
- Dashboard shell
- Calendar UI
- Authentication setup
- Post Composer UI

### 🔄 Phase 1: Data Backbone (NEXT)
- Prisma setup
- Post model
- Connect posts to calendar
- Database integration

### 📝 Phase 2: Post Management
- Post creation flow
- Post editing
- Post deletion
- Post list page

### ⚙️ Phase 3: Settings
- User profile
- Preferences
- Platform connections

### 📊 Phase 4: Analytics
- Post performance
- Engagement metrics
- Platform insights

## 🧪 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🔒 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXTAUTH_SECRET` | Yes* | Alternative to AUTH_SECRET |
| `NEXTAUTH_URL` | No | Canonical URL (default: `http://localhost:3000` for dev) |
| `AUTH_DEMO_PASSWORD` | No | Demo password (default: `12345`) |

*Either `AUTH_SECRET` or `NEXTAUTH_SECRET` must be set.

## 📝 Notes

- **No external calendar libraries**: Calendar is custom-built with Tailwind
- **UI-first approach**: Logic comes after UI is polished
- **Mobile-responsive**: Desktop-first, but mobile-aware
- **Translation-ready**: i18n system in place (currently English only)

## 🤝 Contributing

This is a private project. For questions or suggestions, please open an issue.

## 📄 License

Private project - All rights reserved.

---

**Built with ❤️ using Next.js, React, and Tailwind CSS**
