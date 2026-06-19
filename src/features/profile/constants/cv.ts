import type { CV, NavLink } from '../types'

export const cv: CV = {
  person: {
    name: 'Assem Omar',
    role: 'Full-Stack Software Engineer',
    location: 'Cairo, Egypt',
    timezone: 'Africa/Cairo',
  },
  contact: {
    email: 'assemomar202@gmail.com',
    phone: '+20 109 691 7704',
    linkedin: 'https://linkedin.com/in/assem-omar1',
    github: 'https://github.com/Assemom',
    website: 'https://assemomar.me',
  },
  summary:
    'Full-Stack Software Engineer specializing in ASP.NET Core, C#, and Angular. Shipped production backends for paying clients and built 7+ end-to-end projects spanning enterprise APIs, e-commerce, and AI integration. Computer Science graduate (GPA 3.5, ranked 5th in department), completing ITI\u2019s 9-month Full-Stack .NET diploma.',
  bio: [
    'Full-Stack Software Engineer specializing in ASP.NET Core, C#, and Angular. Shipped production backends for paying clients and built 7+ end-to-end projects spanning enterprise APIs, e-commerce, and AI integration.',
    'Computer Science graduate (GPA 3.5, ranked 5th in department), completing ITI\u2019s 9-month Full-Stack .NET diploma. Strong in Clean Architecture, CQRS, and REST API design, with a track record of writing clean, maintainable, production-ready code.',
    'Seeking a backend or full-stack engineering role to build scalable, maintainable software in a product-focused team.',
  ],
  education: [
    {
      institution: 'Information Technology Institute (ITI)',
      degree: 'Professional Diploma',
      field: '9-Month Full-Stack .NET \u00b7 Professional Development & BI-Infused CRM Track',
      startYear: 2025,
      endYear: 2026,
      notes: 'ASP.NET Core, Clean Architecture, enterprise system design, SQL Server, production-grade software engineering practices.',
    },
    {
      institution: 'Benha University: Faculty of Computer Science & AI',
      degree: 'BSc',
      field: 'Computer Science',
      startYear: 2021,
      endYear: 2025,
      gpa: '3.5 / 4.0 (Very Good)',
      notes: 'Ranked 5th in Department of Information Systems. Graduation project: TravelNest \u2014 led backend in a 6-person team, architected 30+ REST APIs with AI recommendations, Dockerized deployment.',
    },
  ],
  certifications: [],
  expertise: [
    {
      label: 'Backend & API Architecture',
      description:
        'ASP.NET Core Web APIs, Clean Architecture, CQRS with MediatR, REST design, JWT + RBAC, background jobs (Hangfire), payment gateway integration.',
      icon: 'Server',
    },
    {
      label: 'Full-Stack Delivery',
      description:
        'Angular + React frontends with role-based route guards, reactive forms, JWT interceptors; TypeScript, Tailwind, Material-UI. End-to-end shipped systems.',
      icon: 'Monitor',
    },
    {
      label: 'Data & Databases',
      description:
        'SQL Server, PostgreSQL, MySQL, MongoDB; EF Core, Dapper, LINQ, Generic Repository + Unit of Work, normalized schema design, query optimization.',
      icon: 'Database',
    },
    {
      label: 'AI Integration',
      description:
        'RAG pipelines, OpenAI + Gemini APIs, ChromaDB vector storage, semantic retrieval, context-restricted LLM responses to eliminate hallucinations.',
      icon: 'Sparkles',
    },
  ],
  skillGroups: [
    {
      category: 'Languages',
      skills: ['C#', 'Python', 'TypeScript', 'JavaScript (ES6+)', 'Java', 'SQL', 'HTML5', 'CSS3'],
    },
    {
      category: 'Backend',
      skills: ['ASP.NET Core Web API', 'MVC', 'Node.js', 'Express.js', 'Spring Boot', 'SignalR'],
    },
    {
      category: 'Frontend',
      skills: ['Angular', 'React', 'Tailwind CSS', 'Bootstrap', 'Material-UI'],
    },
    {
      category: 'Databases & Data',
      skills: ['SQL Server', 'PostgreSQL', 'MySQL', 'MongoDB', 'EF Core', 'Dapper', 'LINQ', 'Query Optimization'],
    },
    {
      category: 'Architecture',
      skills: ['Clean Architecture', 'CQRS', 'SOLID', 'Design Patterns', 'REST API Design', 'Microservices'],
    },
    {
      category: 'AI / ML',
      skills: ['RAG Systems', 'OpenAI API', 'Gemini API', 'ChromaDB', 'Vector Search', 'LLM Integration'],
    },
    {
      category: 'Testing & Quality',
      skills: ['xUnit', 'Unit Testing', 'Swagger / OpenAPI', 'Code Review'],
    },
    {
      category: 'DevOps & Tools',
      skills: ['Docker', 'Git', 'GitHub', 'CI/CD', 'Postman', 'Linux', 'Visual Studio', 'Hangfire'],
    },
  ],
  projects: [
    {
      id: '01',
      title: 'School Management System API',
      role: 'Backend Architect',
      stack: 'ASP.NET Core \u00b7 Clean Architecture \u00b7 CQRS \u00b7 EF Core \u00b7 JWT \u00b7 xUnit',
      description:
        'Scalable REST API with 30+ endpoints across students, instructors, departments, and enrollments, built on 6-layer Clean Architecture with CQRS via MediatR. Secured with JWT + RBAC, multi-language localization, xUnit service-layer tests.',
      impact: '30+ endpoints shipped on a 6-layer Clean Architecture with CQRS + JWT RBAC',
      link: 'https://github.com/Assemom',
      icon: 'Server',
    },
    {
      id: '02',
      title: 'Sport Club Management System',
      role: 'Full-Stack Engineer',
      stack: 'ASP.NET Core \u00b7 Angular \u00b7 EF Core \u00b7 SQL Server \u00b7 JWT \u00b7 TypeScript',
      description:
        'Full-stack system with ASP.NET Core Web API backend and Angular frontend. Multi-role (Admin / Coach / Member) covering subscriptions, pitch bookings, team and coach management. Normalized SQL Server schema, Generic Repository + Unit of Work, AutoMapper, Angular UI with role-based route guards, reactive forms, JWT HTTP interceptor.',
      impact: 'Multi-role full-stack platform with role-guarded Angular UI and normalized SQL schema',
      link: 'https://github.com/Assemom',
      icon: 'Monitor',
    },
    {
      id: '03',
      title: 'AdvancedChat: Real-Time Chat',
      role: 'Backend Engineer',
      stack: 'ASP.NET Core MVC \u00b7 SignalR \u00b7 EF Core \u00b7 SQL Server \u00b7 Identity',
      description:
        'Real-time chat platform supporting public chat, one-to-one private messaging, and group chats with full message history persisted in SQL Server. ASP.NET Identity auth, online/offline presence via SignalR connection management, role-based group access control.',
      impact: 'Real-time presence + private/group chat with persisted history on SignalR',
      link: 'https://github.com/Assemom',
      icon: 'MessageSquare',
    },
    {
      id: '04',
      title: 'RAG System: Document Q&A',
      role: 'AI Engineer',
      stack: 'Python \u00b7 Node.js \u00b7 OpenAI Embeddings \u00b7 ChromaDB \u00b7 Vector Search',
      description:
        'Full RAG pipeline: document ingestion, chunking, OpenAI embedding generation, ChromaDB vector storage, semantic retrieval across 100+ document chunks. REST /ask endpoint with context-restricted LLM responses to eliminate hallucinations, real-time browser UI for document Q&A.',
      impact: 'Context-restricted LLM answers across 100+ chunks with zero hallucination surface',
      link: 'https://github.com/Assemom',
      icon: 'Sparkles',
    },
  ],
  experience: [
    {
      id: '01',
      title: 'Full-Stack API Developer',
      company: 'Arab River Medical',
      location: 'Cairo, Egypt',
      startDate: '2026-01',
      endDate: '2026',
      highlights: [
        'Designed and shipped a production-ready 3-tier ASP.NET Core Web API (.NET 10) with 15+ endpoints covering product catalogs, lead management, partner portals, and geo-based visitor analytics.',
        'Implemented background job scheduling (Hangfire), SMTP email (Mailkit), Geo-IP tracking, rate limiting, FluentValidation, and AutoMapper; deployed on cloud infrastructure via Docker.',
        'Wrote Swagger documentation and ensured clean, maintainable code structure with clear separation of concerns.',
      ],
    },
    {
      id: '02',
      title: 'Backend Developer',
      company: 'TranslateXable',
      location: 'Cairo, Egypt',
      startDate: '2026-01',
      endDate: '2026',
      highlights: [
        'Delivered a fully production-ready backend for a live paying client: credit-based translation system, Paymob payment gateway, JWT authentication, and role-based access control.',
        'Built admin, blog, and translation history modules with complete Swagger documentation; Dockerized for zero-friction cloud deployment and client handoff.',
        'Collaborated with the client through iterative feedback cycles, adapting the system to evolving requirements.',
      ],
    },
    {
      id: '03',
      title: 'MERN-Stack Web Development Intern',
      company: 'DEPI',
      location: 'Nasr City, Egypt',
      startDate: '2024-01',
      endDate: '2025-01',
      highlights: [
        'Built full-stack applications using React, Node.js, Express, and MongoDB with REST API integrations; applied Tailwind CSS and Material-UI for polished front-end delivery.',
        'Delivered dashboards, task-management tools, e-commerce logic, and a Gemini AI chatbot; practiced test-driven iteration and clean code principles throughout.',
      ],
    },
    {
      id: '04',
      title: 'RPA Automation Engineer Intern',
      company: 'Raya Information Technology',
      location: 'Maadi, Egypt',
      startDate: '2023-01',
      endDate: '2024-01',
      highlights: [
        'Designed and deployed end-to-end automation workflows using UiPath Orchestrator, reducing manual processing time by an estimated 40% across core business processes.',
        'Built RPA scripts for data extraction, validation, and automated report generation; demonstrated proactive ownership of deliverables.',
      ],
    },
  ],
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Fluent' },
  ],
  interests: [],
}

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const militaryStatus = 'Military Service: Completed'
