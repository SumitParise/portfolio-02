# Interactive Developer Portfolio Website

A premium, modern, and fully interactive personal portfolio website designed for software engineers. It is visually stunning, accessible, fully responsive, and optimized for performance.

## 🚀 Live Demo & Features
- **Mouse-Interactive Particle Background**: Custom high-performance HTML5 Canvas particle network in the Hero section that reacts to mouse positions.
- **Glassmorphism Design System**: Tailored light and dark modes powered by Tailwind CSS v4, persisted in `localStorage`.
- **Active Navigation Highlights**: Dynamic scrollspy header indicating the current section in view.
- **Interactive Timeline**: Expandable career timeline cards displaying accomplishments and tech stacks.
- **Filterable Projects Grid**: Category-filtered project directory that supports layout transitions and opens detailed details modals.
- **Testimonial Carousel**: Smooth slide animation transitions.
- **Validated Contact Form**: Full client-side inputs checking, loading indicators, and success animations.
- **Floating Back-to-Top**: Quick, smooth scrolling button positioned in the footer.
- **Custom Brand Icons**: Pre-compiled inline SVG social icons for GitHub, LinkedIn, and Twitter/X (resolving modern lucide-react brand icons deprecations).

---

## 🛠️ Tech Stack
- **Framework**: [React 18](https://react.dev/) + [Vite](https://vite.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/) (for interface items) + Custom inline SVG (for brand icons)

---

## 📂 Project Structure
```text
/src
  ├── /components        # Shared interactive UI components
  │    ├── Navbar.tsx             # Glassmorphic responsive sticky menu
  │    ├── ThemeToggle.tsx        # Motion-animated light/dark switch
  │    ├── ParticleBackground.tsx # Canvas-based interactive connection particles
  │    ├── ProjectModal.tsx       # Detailed project case study popup overlay
  │    └── SocialIcons.tsx        # Brand SVG wrappers (GitHub, LinkedIn, Twitter/X)
  ├── /sections          # Top-level website sections
  │    ├── Hero.tsx               # Entry landing section with CTAs
  │    ├── About.tsx              # Bio and summarized skills tags
  │    ├── Experience.tsx         # Expandable timeline blocks
  │    ├── Projects.tsx           # Category-filterable projects grid
  │    ├── Skills.tsx             # Animated progress bars for skills
  │    ├── Testimonials.tsx       # Slider reviews carousel
  │    ├── Contact.tsx            # Validated form with simulated API submit
  │    └── Footer.tsx             # Back to top and socials
  ├── /data              # Centralized configuration data
  │    └── portfolioData.ts       # Main data file containing all copy text
  ├── /hooks             # Custom helper hooks
  │    ├── useTheme.ts            # LocalStorage dark mode syncer
  │    └── useActiveSection.ts    # IntersectionObserver-based active menu detector
  ├── App.tsx            # Orchestrator layout page
  ├── main.tsx           # Application root entry
  └── index.css          # Global Tailwind declarations and imports
```

---

## 💻 Local Setup & Development

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v18 or higher) and [npm](https://www.npmjs.com/) installed.

### 2. Installation
Clone the repository and install the dependencies:
```bash
npm install
```

### 3. Run Development Server
Start the local development server with hot module reloading (HMR):
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 4. Build for Production
To bundle and optimize the project for production deployment (Vercel, Netlify, GitHub Pages, etc.):
```bash
npm run build
```
The compiled, production-ready assets will be created in the `/dist` directory.

---

## 🎨 How to Customize Content

All text copy, projects, experience history, skills list, and social profiles are stored centrally in a single TypeScript file for easy editing. You **do not** need to edit the JSX code to change the site content!

### Editing the Content Data
Open the [portfolioData.ts](file:///c:/Study/Portfolio/Portfolio-website/src/data/portfolioData.ts) file:
1. **Personal Information**: Change the name, role description, bio, and resume download link in the `personal` object.
2. **Skills**: Add or remove items, or adjust the `level` slider values (0 to 100) inside the `skillsCategories` array. The progress bars will automatically scale and animate to the new levels.
3. **Work History**: Add or remove career timeline cards inside the `experiences` array.
4. **Projects**: Edit card summaries, highlights, and tags inside the `projects` array. The grid filter buttons will dynamically extract tags and adapt automatically.
5. **Testimonials**: Update user reviews inside the `testimonials` list.
6. **Social Links**: Set up your personal URLs in the `socials` record.

### Adding Personal Assets
- **Avatar Image**: Place your professional portrait in the `/public/assets` directory (e.g. `avatar.jpg`) and reference it in the `personal.avatar` path.
- **Resume Download**: Place your PDF resume (e.g. `resume.pdf`) in the `/public/` directory and update the `personal.resumeUrl` path to point to `/resume.pdf`.
- **Project Snapshots**: Add visual covers in `/public/assets/` and point to them in the `projects.image` fields.
