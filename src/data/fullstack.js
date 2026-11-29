import lease from "../assets/lease-loop.mp4"
import leaseThumb from "../assets/lease-loop-thumb.webp"
import leaseLogo from "../assets/lease-loop-logo.svg"
import classdeskThumb from "../assets/classdesk-thumb.webp"
import classdeskLogo from "../assets/classdesk-logo.svg"

const fullstack = [
    {
        id: 'p4',
        title: 'Lease Loop (Northfina × Hive Hackathon)',
        featured: true,
        badge: 'Hackathon Winner · Nov 2026',
        video: lease,
        logo: leaseLogo,
        thumb: { src: leaseThumb, width: 800, height: 340 },
        glance: {
            team: '3 developers, 24 hours',
            role: 'Asset status model, row schemas, application decision race, question-flow validation, contract signing and the signed audit chain, plus pull request reviews',
            outcome: 'Won the Northfina × Hive Helsinki hackathon (Nov 2026), delivering every spine feature, smart problem and judges\' scenario card',
        },
        description: 'A circular-economy leasing platform that takes one e-bike, laptop or farm machine through three lives: live pricing, smart applications, contracts, VAT-correct invoicing, fair early exits and second-life matchmaking.',
        para1: 'Lease Loop was built by Team LeaseMasters (three developers) in 24 hours at the Northfina × Hive Helsinki hackathon in November 2026, and won. The brief: build a leasing app where a single asset lives several lives. A customer gets a live price from the list of the day, answers a question flow that asks only what the amount needs, and signs a contract that locks the price but not the tax. Monthly invoices each take the VAT of their own date, an early exit is settled line by line, and a returned item is assessed, re-priced on a residual-value curve and offered to a waiting list by explicit ranking rules. Every item has a passport showing its lives and the CO₂ and money each later life saved.\n\nThe team delivered all seven spine features, all seven optional "smart problems" and all ten judges\' scenario cards, each proved twice: as a pure table-driven test on the real data pack and end to end against a migrated database. The app runs in English, Finnish, Swedish and Estonian. My part covered the asset status model, the row schemas, the application decision race, question-flow validation, contract signing and the signed audit chain, plus reviewing pull requests. After the hackathon I extended my own copy with real sign-in, sessions and mock bank identification.',
        para2: '• Tamper-Evident, Signed Audit Chain:\nEvery state change writes an audit row in the same transaction, carrying the hash of the previous row and an Ed25519 signature from a key held outside the database. Each new head is anchored to an external file and can be timestamped by a public RFC 3161 authority, so even a full rewrite that recomputes every hash is caught, and the audit page names the first broken row.\n\n• Money That Adds Up:\nAll amounts are integer cents with one half-up rounding rule in one function. Property-based tests (fast-check) prove that a quote\'s total always equals the sum of its invoices, including across the 25.5 % → 26 % Finnish VAT change and leap-year due dates.\n\n• Secure Sign-In and Sessions (post-hackathon):\nReplaced the demo actor cookie with database-backed sessions: scrypt-hashed passwords, hashed random session tokens in HttpOnly cookies, per-account lockout, rate limiting, cross-site write protection and identical responses for every failed login. The admin can act as a customer, and every audit row records both identities.\n\n• Bank Identification (post-hackathon):\nAdded bank-style strong identification for private customers at sign-in and at contract signing, backed by validated Finnish personal identity codes and a mock Test Bank.\n\n• Decision-Driven, Agent-Assisted Workflow:\nEvery interpretation of the brief became a numbered decision record (97 so far) with its reasoning and the alternatives rejected. AI coding agents wrote much of the code under rules we set, while we owned the design, checked the logic and reviewed every pull request. CI enforces formatting, linting, type checks, a 60 % coverage gate, secret scanning and conventional commits.',
        tech: ['Next.js', 'TypeScript', 'React', 'Prisma', 'SQLite', 'Zod', 'Tailwind CSS', 'Vitest', 'fast-check', 'GitHub Actions'],
        repo: 'https://github.com/ThomasParratt/lease-loop'
    },
    {
        id: 'p1',
        title: 'Classdesk (MVP)',
        featured: true,
        logo: classdeskLogo,
        thumb: { src: classdeskThumb, width: 800, height: 340 },
        description: 'Classdesk is a full-stack school management app for handling users, courses, class sessions, and enrollments, with role-based dashboards for admins, instructors and students and an OpenAPI-enforced API contract.',
        para1: 'Classdesk is a production-ready, full-stack enterprise web application designed to optimize the administration of courses, class sessions, and student enrollments. Inspired by real-world feedback from students and employees at a local language school, the platform features a secure JWT-based authentication system and strict role-based access control (RBAC) across three distinct user archetypes: Administrators, Instructors, and Students.\n\nThe architecture pairs an Express and Prisma (PostgreSQL) backend with a type-safe React, TypeScript, and Vite frontend. Built with environment parity in mind, the entire ecosystem is containerized with Docker, driven by an OpenAPI specification that is enforced as the API contract rather than just documenting it, and guarded by a Vitest integration suite and GitHub Actions CI. Admin lists for users, courses and sessions are paginated and searchable.',
        para2: '• Type-Safe Full-Stack Architecture:\nConnected a tightly typed TypeScript frontend to a structured relational backend API, ensuring compile-time safety.\n\n• Relational Data Modeling:\nArchitected complex database schemas and many-to-many relationships using Prisma ORM, ensuring strict data integrity.\n\n• Granular Role-Based Authorization:\nImplemented robust backend middleware and dynamic frontend routing to securely separate data management workflows.\n\n• OpenAPI as the Single Source of Truth:\nEvery request is validated against openapi.yaml (token, role, path params and body) before it reaches a route, and the frontend\'s TypeScript API types are generated from the same file. CI fails if the two drift apart.\n\n• Scalable Data Access:\nAdded offset pagination and search to the users, courses and sessions endpoints, plus date-range filtering for sessions, behind a tabbed admin dashboard whose open tab is kept in the URL.\n\n• Production-Grade DevOps Workflows:\nUsed Docker Compose to eliminate environment drift, with a hardened production config and container health checks. Git hooks run secret scanning, linting, Conventional Commit checks, type checks and tests before code leaves the machine.',
        tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'OpenAPI', 'JWT', 'bcrypt', 'Vitest', 'Docker', 'AWS', 'GitHub Actions'],
        repo: 'https://github.com/ThomasParratt/school-system'
    },
    {
        id: 'p2',
        clickable: false,
        title: 'ft_transcendence (Final Hive project)',
        description: 'A comprehensive full-stack web platform featuring a local multi-player arcade engine, secure social layer, user authentication, and comprehensive metrics tracking.',
        para1: 'ft_transcendence serves as the comprehensive capstone application of the Hive Helsinki curriculum, combining a client-side arcade engine with a modern social network architecture. The platform orchestrates a shared-screen, local multi-player gaming interface (Pong/Block Battle) built around high-frequency frame rendering loops and immediate-input controller polling. Beyond the gameplay layer, the system manages asynchronous friend systems, global match history tables, and interactive leaderboards, all protected by a defense-in-depth security approach featuring secure session management and hashed user storage.\n\nDeveloped as a multi-engineer team project, the platform acts as an excellent study in distributed web architecture. It highlights the successful integration of a component-driven frontend, a relational database model, and a robust RESTful API optimized for data integrity and comprehensive profile tracking.',
        para2: '• Deterministic Game Loop & Physics Engine:\nEngineered a high-frequency client-side rendering loop to manage real-time game states, processing rapid velocity updates, paddle vector adjustments, and precise wall-collision matrices.\n\n• Shared-Device Input Mapping:\nDesigned an asynchronous event listener pipeline to handle concurrent, dual-player input processing on a single keyboard layout, preventing key-jamming conflicts and maintaining deterministic gameplay loops.\n\n• End-to-End Security & Identity:\nEngineered a secure user identity pipeline implementing multi-factor or OAuth2 authentication loops, protected JWT session state handling, and secure database password encryption.\n\n• Complex Relational Schema Design:\nModeled transactional database schemas to seamlessly manage concurrent user records, friend matrices, multi-tiered match histories, and live leaderboard data while preserving relational integrity.\n\n• Agile System Integration:\nCoordinated in an agile team environment to manage cross-cutting features, utilizing continuous integration habits to merge independent UI components and backend route groups into a stable production pipeline.',
        tech: ['TypeScript', 'Node.js / Python', 'PostgreSQL', 'Docker Compose', 'Git', 'CSS / HTML5 Canvas'],
        repo: 'https://github.com/ThomasParratt/ft_transcendence'
    },
    {
        id: 'p3',
        clickable: false,
        title: 'Timetable App',
        description: 'Enables the user to create an A4 printable classroom schedule for Berlitz Helsinki.',
        tech: ['React', 'JavaScript', 'Node'],
        repo: 'https://github.com/ThomasParratt/day_schedule',
        live: 'https://day-schedule.vercel.app/'
    }
]

export default fullstack