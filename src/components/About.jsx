const skills = [
    { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Go', 'C', 'C++', 'SQL', 'HTML / CSS'] },
    { label: 'Frameworks', items: ['React', 'Next.js', 'Node.js', 'Express', 'Prisma', 'Tailwind CSS', 'Zod'] },
    { label: 'Tools', items: ['Git', 'Docker', 'GitHub Actions', 'PostgreSQL', 'WebSockets', 'Vitest', 'Vite', 'AWS', 'Vercel', 'Render', 'Valgrind'] },
]

import { chipClass } from "./linkButton"

export default function About() {
    return (
        <section className="pt-12 pb-12 relative mt-8">
            <div className="max-w-6xl mx-auto px-6 space-y-6">
                <h2 className="text-xl md:text-2xl font-extrabold text-sky-900">ABOUT ME</h2>
                <div className="max-w-3xl text-sky-950 font-medium md:text-xl leading-relaxed space-y-6">
                        <p>
                            I'm a Software Engineer working across full-stack web development and low-level systems.
                            I completed the peer-learning core curriculum at{" "}
                            <a
                                href="https://hive.fi"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline underline-offset-4 font-bold hover:text-sky-600"
                            >
                                Hive Helsinki
                            </a>
                            , where there are no teachers or lectures. That taught me to break down hard problems on my own,
                            write memory-safe code under strict constraints, and build software from scratch.
                        </p>

                        <p>
                            Before engineering, I worked as an ESL teacher for corporate and academic learners worldwide.
                            I bring that experience to engineering teams: I can explain technical ideas clearly to anyone.
                        </p>

                        <p>
                            I build type-safe, containerized web applications, and I'm looking for a Junior Developer or
                            Full-Stack Engineer role.
                        </p>
                </div>

                <h2 className="pt-6 text-xl md:text-2xl font-extrabold text-sky-900">SKILLS</h2>
                <dl className="max-w-3xl divide-y divide-sky-200 border-y border-sky-200">
                    {skills.map(group => (
                        <div key={group.label} className="py-4 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
                            <dt className="text-sm font-extrabold tracking-wide text-sky-900 uppercase mb-2 sm:mb-0 sm:pt-1">{group.label}</dt>
                            <dd>
                                <ul className="flex flex-wrap gap-2 text-sm">
                                    {group.items.map(item => (
                                        <li key={item} className={chipClass}>{item}</li>
                                    ))}
                                </ul>
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}
