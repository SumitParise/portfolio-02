export interface Skill {
  name: string;
  level: number; // 0 to 100
  iconName?: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  achievements: string[];
  skillsUsed: string[];
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  category: 'Fullstack' | 'Frontend' | 'Backend' | 'DevOps';
  tech: string[];
  image: string;
  liveLink: string;
  githubLink: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
  email: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    role: string;
    tagline: string;
    bio: string;
    avatar: string;
    resumeUrl: string;
  };
  skillsCategories: SkillCategory[];
  experiences: ExperienceEntry[];
  projects: Project[];
  testimonials: Testimonial[];
  socials: SocialLinks;
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Alex Rivera",
    role: "Senior Full Stack Engineer",
    tagline: "Architecting Scalable Web Applications & Interactive Experiences",
    bio: "I am a passionate software engineer with 7+ years of experience building high-performance web applications. I specialize in React/TypeScript on the frontend and Node.js/Go on the backend. I have a strong foundation in cloud-native technologies (Docker, AWS) and a deep love for craft UI, animations, and micro-interactions that elevate user experiences.",
    avatar: "/assets/avatar.jpg", // We will generate this image later
    resumeUrl: "#"
  },
  skillsCategories: [
    {
      title: "Languages",
      skills: [
        { name: "TypeScript / JavaScript", level: 95 },
        { name: "Go (Golang)", level: 85 },
        { name: "Python", level: 80 },
        { name: "HTML5 / CSS3", level: 90 },
        { name: "SQL", level: 85 }
      ]
    },
    {
      title: "Frontend Stack",
      skills: [
        { name: "React (Vite / Next.js)", level: 95 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Redux Toolkit / Zustand", level: 88 },
        { name: "Framer Motion", level: 85 },
        { name: "GraphQL (Apollo)", level: 80 }
      ]
    },
    {
      title: "Backend & DBs",
      skills: [
        { name: "Node.js (NestJS / Express)", level: 90 },
        { name: "RESTful APIs / gRPC", level: 88 },
        { name: "PostgreSQL / MySQL", level: 85 },
        { name: "MongoDB / Redis", level: 80 },
        { name: "GraphQL Server", level: 82 }
      ]
    },
    {
      title: "DevOps & Tools",
      skills: [
        { name: "Docker / Containerization", level: 85 },
        { name: "AWS (S3, EC2, Lambda, RDS)", level: 80 },
        { name: "CI/CD (GitHub Actions)", level: 85 },
        { name: "Git & Agile Workflows", level: 95 },
        { name: "Linux / Bash Scripting", level: 75 }
      ]
    }
  ],
  experiences: [
    {
      id: "exp-1",
      role: "Senior Full Stack Engineer",
      company: "Vortex Labs",
      location: "San Francisco, CA (Remote)",
      period: "2023 - Present",
      achievements: [
        "Led the migration of a legacy monolithic platform to a modern Next.js micro-frontend architecture, resulting in a 40% improvement in page load performance.",
        "Architected and developed a real-time analytics dashboard using Node.js, Redis, and WebSockets, handling over 10,000 concurrent active users.",
        "Mentored a team of 4 junior developers, introducing code quality guidelines, unit testing practices, and automated CI/CD workflows."
      ],
      skillsUsed: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Redis", "WebSocket", "Docker", "AWS"]
    },
    {
      id: "exp-2",
      role: "Software Engineer III",
      company: "CloudSync Technologies",
      location: "Austin, TX",
      period: "2020 - 2023",
      achievements: [
        "Designed and implemented high-throughput REST APIs in Go, decreasing server response time by 35% compared to the legacy Python service.",
        "Developed and maintained critical core features of a cloud file synchronization service, resolving race conditions and reducing data sync errors by 50%.",
        "Managed containerized services deployment using AWS ECS and GitHub Actions pipelines."
      ],
      skillsUsed: ["Go", "Python", "PostgreSQL", "Docker", "AWS ECS", "GitHub Actions", "Unit Testing"]
    },
    {
      id: "exp-3",
      role: "Frontend Developer",
      company: "PixelCraft Interactive",
      location: "New York, NY",
      period: "2018 - 2020",
      achievements: [
        "Built responsive ecommerce storefronts and administrative dashboards using React, Redux, and Tailwind CSS.",
        "Collaborated with UI/UX designers to implement a custom design system with highly reusable components, slashing frontend delivery cycles by 30%.",
        "Optimized frontend bundle sizes by 25% through lazy loading, code-splitting, and image assets optimization."
      ],
      skillsUsed: ["React", "Redux", "Sass", "Tailwind CSS", "Webpack", "Responsive Design"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Nova Dashboard",
      shortDescription: "A modern, real-time analytics dashboard for monitoring cloud infrastructure operations.",
      longDescription: "Nova Dashboard is a sophisticated cloud operations portal offering real-time charting, resource utilization metrics, and automated alerts for multi-cloud deployments. Built with a fast React frontend, it communicates with a Go backend via gRPC-web and WebSockets to receive instant server health updates.",
      category: "Fullstack",
      tech: ["React", "Go", "TypeScript", "Tailwind CSS", "WebSocket", "Recharts", "Docker"],
      image: "/assets/nova_dashboard.jpg",
      liveLink: "https://nova-dashboard-demo.vercel.app",
      githubLink: "https://github.com/alexrivera/nova-dashboard",
      highlights: [
        "Real-time resource graphs using Recharts and WebSockets stream connection.",
        "Comprehensive theme support with automatic system dark/light synchronization.",
        "Role-based access control and JWT session management securely integrated."
      ]
    },
    {
      id: "proj-2",
      title: "Solace E-Commerce",
      shortDescription: "A premium minimalist lifestyle brand ecommerce storefront with integrated payments.",
      longDescription: "Solace E-Commerce is a lightning-fast head-less commerce storefront. It utilizes Next.js for Static Site Generation (SSG) and Server-Side Rendering (SSR) to optimize SEO rankings. It features integrated cart management, search filters, and an animated Stripe payment flow.",
      category: "Frontend",
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "Stripe API", "Framer Motion"],
      image: "/assets/solace_ecommerce.jpg",
      liveLink: "https://solace-commerce-demo.vercel.app",
      githubLink: "https://github.com/alexrivera/solace-commerce",
      highlights: [
        "Fluid page transitions and micro-animations built using Framer Motion.",
        "Optimized for SEO with structured schema markup and dynamically generated meta tags.",
        "Fully accessible checkout flow complying with WCAG AA standards."
      ]
    },
    {
      id: "proj-3",
      title: "KubeDeploy API",
      shortDescription: "Go-based REST service for orchestrating single-click container deployments on K3s.",
      longDescription: "KubeDeploy API is a developer-centric command orchestration tool that connects with lightweight Kubernetes (K3s) instances. It automates container building, registry pushing, and deployment scaling via webhooks from GitHub, offering developers a simple Heroku-like developer experience.",
      category: "Backend",
      tech: ["Go", "Kubernetes API", "Docker Registry", "Redis", "PostgreSQL", "GitHub Webhooks"],
      image: "/assets/kubedeploy.jpg",
      liveLink: "https://kubedeploy-docs.vercel.app",
      githubLink: "https://github.com/alexrivera/kubedeploy-api",
      highlights: [
        "Asynchronous task queue using Redis and Go channels to handle build queues.",
        "Real-time build logs streamed to the frontend via Server-Sent Events (SSE).",
        "Comprehensive Swagger/OpenAPI documentation auto-generated from code annotations."
      ]
    },
    {
      id: "proj-4",
      title: "LogiOps Infrastructure",
      shortDescription: "Infrastructure-as-code scripts and GitOps workflows for deploying high-availability setups.",
      longDescription: "LogiOps is a reference repository containing Terraform configurations and Ansible playbooks to provision and configure high-availability clusters on AWS. It setups load balancers, multi-AZ database replication, auto-scaling groups, and Prometheus/Grafana monitoring agents.",
      category: "DevOps",
      tech: ["Terraform", "Ansible", "AWS (VPC, ALB, RDS, AutoScaling)", "Grafana", "GitHub Actions"],
      image: "/assets/logiops.jpg",
      liveLink: "https://logiops-grafana.vercel.app",
      githubLink: "https://github.com/alexrivera/logiops-infrastructure",
      highlights: [
        "Automated deployment validation with Terraform compliance checks.",
        "Grafana dashboards pre-configured with active alerting rule notifications.",
        "Secret encryption using AWS KMS and Ansible Vault security guidelines."
      ]
    }
  ],
  testimonials: [
    {
      id: "test-1",
      quote: "Alex is an outstanding engineer who consistently delivers high-quality code. His ability to lead the migration of our application without downtime was incredibly impressive. He is a phenomenal team player.",
      author: "Sarah Jenkins",
      role: "VP of Product",
      company: "Vortex Labs",
      avatar: "/assets/testimonial1.jpg"
    },
    {
      id: "test-2",
      quote: "Working with Alex was a breeze. He translated our complex Figma designs into clean, fluid React components, writing highly performant and accessible code. The micro-animations he added make the site feel premium.",
      author: "Marcus Chen",
      role: "Lead UI/UX Designer",
      company: "PixelCraft Interactive",
      avatar: "/assets/testimonial2.jpg"
    }
  ],
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "alex.rivera.dev@example.com"
  }
};
