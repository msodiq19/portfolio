export const personalInfo = {
    name: "Sodiq Muhammed",
    title: "Frontend Engineer",
    tagline: "React · TypeScript · Next.js",
    bio: "I build production web applications with React, TypeScript, and Next.js — from complex dashboards and business workflows to responsive product interfaces.",
    location: "Lagos, Nigeria",
    email: "muhammedsodiq2018@gmail.com",
    phone: "+234 813 508 4641",
    github: "https://github.com/msodiq19",
    linkedin: "https://linkedin.com/in/sodiq19",
    availability: "Open to opportunities",
};

/**
 * No stats band. Previous versions claimed "3+ Years Experience", "10+ Projects
 * Shipped", "5+ Happy Clients", and an attempted non-numeric replacement
 * ("2022 / First Client-Paid Role", "Production / What I Work On", "Remote /
 * Available For") that needed a full sentence to decode. Every version cost the
 * recruiter more effort than it returned. Section removed deliberately.
 */

/** Frontend made visually dominant, per the skills regrouping. */
export const skills = [
    { category: "Languages", items: ["TypeScript", "JavaScript", "Python", "PHP"] },
    {
        category: "Frontend",
        items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS", "SWR", "RTK Query"],
    },
    { category: "Backend & Data", items: ["Node.js", "REST APIs", "PostgreSQL", "MySQL", "Laravel"] },
    { category: "Testing", items: ["Vitest", "React Testing Library"] },
    { category: "Tools", items: ["Git", "GitHub", "Bitbucket Pipelines", "GitHub Actions", "Vite", "Docker"] },
];

export const experiences = [
    {
        company: "QuantumSphere Technologies Ltd",
        role: "Frontend Developer (Contract)",
        period: "Jan 2023 – Aug 2026",
        type: "Contract · Remote",
        description:
            "Frontend delivery across fintech, marketing and internal operations platforms, delivered as contracts through QuantumSphere Technologies Ltd.",
        highlights: [
            "Led frontend development of the MonieTracka fintech admin dashboard: financial reporting, data visualization and operational interfaces over transaction data; defined and maintained API contracts with backend developers.",
            "Delivered the Simestra Marketing Platform frontend as a subcontract: a service layer normalizing backend responses, a Redux-to-SWR migration, role-based access control across 15+ resource types and four user roles, automated tests, and Architecture Decision Records.",
            "Delivered 4Runner Global Services work through QuantumSphere: rebuilt the internal operations dashboard and redesigned the landing page, owning requirements, UI/UX, implementation and deployment.",
            "Consolidated multi-stream filter logic into a memoized computation pipeline over large financial datasets and fixed state-sync loops.",
            "Automated frontend deployment workflows with Bitbucket Pipelines.",
        ],
        tags: ["React", "TypeScript", "Dashboard", "Fintech", "CI/CD"],
    },
    {
        company: "Freelance",
        role: "Frontend / Software Engineer",
        period: "Jan 2022 – Present",
        type: "Independent · Remote",
        description:
            "Client-paid work across business websites, dashboards, internal tools and a contract e-learning platform. People paid me to build software.",
        highlights: [
            "Delivered a contract engagement for Excellent Link Academy (Mar 2025 – Oct 2025): built a responsive e-learning platform for low-bandwidth users, redesigned dashboard data flow to cut redundant API requests, and traced intermittent payment-enrolment failures to a session/queue race condition.",
            "Built real-time fleet analytics interfaces for logistics operations using live GPS and telemetry data.",
            "Built internal monitoring tools for operational teams working under constrained network conditions.",
            "Built client-facing websites, dashboards and internal business tools using React, TypeScript and modern web technologies.",
        ],
        tags: ["React", "TypeScript", "Dashboard", "Real-time"],
    },
];

export const projects = [
    {
        id: 1,
        title: "Marketing Platform Architecture",
        category: "Case Study · Professional Engineering",
        description:
            "How I handled a changing API, state management, access control, testing and frontend architecture in a real production system.",
        longDescription:
            "A case study of the Simestra marketing platform frontend. The API responses changed often, server state was tangled with client state, and access control had to work across many resource types and four roles. This documents how that was structured, what was tested, and which decisions were recorded as ADRs — and why.",
        tags: ["System Design", "State Management", "RBAC", "Testing", "Technical Writing"],
        image: "/Simestra.jpg",
        github: "https://github.com/msodiq19/marketing-platform-architecture",
        live: "https://dmsodiq.xyz/blog/what-i-stopped-doing-in-react",
        private: false,
        visible: true,
        featured: true,
        metrics: ["Real production system", "State management", "Access control", "Testing"],
    },
    {
        id: 2,
        title: "Simestra Marketing Platform",
        category: "Production Work · Enterprise SaaS",
        description:
            "Production marketing automation platform supporting multi-channel campaign workflows.",
        longDescription:
            "Client project delivered through QuantumSphere Technologies Ltd. I built and maintained the frontend: a service layer that normalized backend responses, a migration of server-state management from Redux to SWR, and role-based access control across 15+ resource types and four user roles. Also added automated tests and documented architectural decisions as ADRs.",
        tags: ["React", "TypeScript", "SWR", "RBAC", "REST APIs"],
        image: "/Simestra.jpg",
        github: null,
        live: null,
        private: true,
        visible: true,
        featured: true,
        metrics: ["Client project", "Multi-channel workflows", "RBAC across 15+ resources"],
    },
    {
        id: 3,
        title: "MonieTracka",
        category: "Production Work · Fintech",
        description:
            "Fintech administration and reporting platform. Frontend lead: financial reporting, data visualization, and operational interfaces.",
        longDescription:
            "Internal fintech admin dashboard at QuantumSphere Technologies. I led the frontend — reporting and data visualization over transaction and financial data, with deployment automated through Bitbucket Pipelines and API contracts defined alongside backend developers.",
        tags: ["React", "TypeScript", "Data Visualization", "CI/CD"],
        image: "/DamitolFinPlus.png",
        github: null,
        live: null,
        private: true,
        visible: true,
        featured: true,
        metrics: ["Fintech", "Reporting & visualization", "Bitbucket Pipelines"],
    },
    {
        id: 4,
        title: "Excellent Link Academy",
        category: "Production Work · Education",
        description:
            "Low-bandwidth e-learning platform built with React, Inertia, Laravel and Tailwind CSS.",
        longDescription:
            "Freelance contract work for a training academy. Most students access course material on mobile data, so performance was a product requirement rather than an optimization pass. I redesigned dashboard data flow to cut redundant API requests and improved initial page-load performance.",
        tags: ["React", "Inertia", "Laravel", "Tailwind CSS"],
        image: "/Home-Excellent-Link-Academy.png",
        github: null,
        live: null,
        private: true,
        visible: true,
        featured: true,
        metrics: ["Low-bandwidth users", "Redesigned data flow", "Contract"],
    },
    {
        id: 5,
        title: "Res3archSync",
        category: "Real-Time Collaborative Web Application",
        description:
            "Real-time collaborative web application built around CRDTs (Yjs) and WebSockets for conflict-free multi-user editing.",
        longDescription:
            "Built during a hackathon to understand what happens below the API layer. Yjs CRDTs handle convergence between clients without a central lock, WebSockets carry the sync messages. The interesting work is in the tradeoffs between consistency guarantees, latency, and the complexity a team takes on by adopting them.",
        tags: ["React", "TypeScript", "Yjs", "WebSockets"],
        image: "/research-sync.png",
        github: "https://github.com/msodiq19",
        live: null,
        private: false,
        visible: true,
        featured: false,
        metrics: ["Conflict-free sync", "Multi-user", "WebSockets"],
    },
    {
        id: 6,
        title: "In Case",
        category: "Web App · Privacy Engineering",
        description:
            "Security-conscious frontend engineering: a zero-knowledge delivery tool where the server never sees plaintext. All encryption happens client-side with AES-GCM via the Web Crypto API.",
        longDescription:
            "An experiment in designing a trust model rather than an interface. The server is a storage layer with no access to message content, identity is token-based with no accounts, and key material is handed over in the URL fragment so it never reaches server logs. Idempotent release logic handles duplicate delivery under failure conditions.",
        tags: ["Next.js", "TypeScript", "Web Crypto API", "AES-GCM"],
        image: "/last-message.png",
        github: "https://github.com/msodiq19/last-message-web",
        live: "https://last-message.dmsodiq.xyz",
        private: false,
        visible: true,
        featured: false,
        metrics: ["Client-side encryption", "Zero-knowledge server", "No accounts"],
    },
    {
        id: 7,
        title: "DailyBlueprints",
        category: "Web App · Product",
        description:
            "A shipped productivity and planning web app for daily goals and task management.",
        longDescription:
            "A clean, focused tool for planning and tracking daily goals. Live and publicly accessible — built and shipped as a real product rather than a tutorial.",
        tags: ["Next.js", "TypeScript", "Productivity", "Deployed"],
        image: "/DailyBlueprints.png",
        github: "https://github.com/msodiq19",
        // NOTE: the Vercel subdomain is misspelled ("dailybluprints"). The
        // correctly-spelled host returns 404. Link the deployed URL, or rename
        // the subdomain in Vercel and update this plus application-materials/github.md.
        live: "https://dailybluprints.dmsodiq.xyz",
        private: false,
        visible: true,
        featured: false,
        metrics: ["Live product", "Deployed"],
    },
];

export const education = {
    degree: "B.Sc. Computer Science",
    institution: "University of Lagos",
    period: "2018 – 2025",
    gpa: "3.50 / 5.00",
    country: "Nigeria",
};