import fullstack from '../data/fullstack'
import frontend from '../data/frontend'
import systems from '../data/systems'
import ProjectCard from './ProjectCard'

// Featured cards take a whole row; the others go two to a row. Returns, by card id, the
// classes that widen a card left alone on its row, so no row has a gap. Cards with
// liveInternal (Pong) are shown only on large screens with a mouse (the kbd variant), so the
// rows are worked out for md and for kbd apart. The kbd spans are !important: Tailwind
// puts md: after custom variants, so md:col-span-2 would otherwise win on a computer.
function loneCardClasses(projects) {
    const lone = (visible) => {
        const ids = new Set()
        let open = false // a card is waiting for a partner on its row
        visible.forEach((p, i) => {
            if (p.featured) { open = false; return }
            if (open) { open = false; return }
            const next = visible[i + 1]
            if (!next || next.featured) ids.add(p.id)
            else open = true
        })
        return ids
    }
    const loneMd = lone(projects.filter(p => !p.liveInternal))
    const loneKbd = lone(projects)
    const classes = {}
    for (const p of projects) {
        if (p.featured) continue
        const md = loneMd.has(p.id), kbd = loneKbd.has(p.id)
        if (md || kbd) classes[p.id] = `${md ? 'md:col-span-2' : ''} ${kbd ? 'kbd:!col-span-2' : 'kbd:!col-span-1'}`.trim()
    }
    return classes
}

const sections = [
    { title: 'FULL-STACK & WEB APPLICATIONS', collection: 'fullstack', projects: fullstack },
    { title: 'FRONTEND & INTERACTIVE PROJECTS', collection: 'frontend', projects: frontend },
    { title: 'SYSTEMS & LOW-LEVEL PROGRAMMING', collection: 'systems', projects: systems },
]


export default function Projects() {
    return (
        <section id="projects" className="py-8">
            <div className="max-w-6xl mx-auto px-6">
                {sections.map(({ title, collection, projects }) => {
                    const wide = loneCardClasses(projects)
                    return (
                        <div key={collection}>
                            <h2 className="mt-8 text-xl md:text-2xl font-extrabold text-sky-900">{title}</h2>
                            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {projects.map((p) =>
                                    <ProjectCard
                                        key={p.id}
                                        p={p}
                                        spanClass={wide[p.id]}
                                        detailTo={p.clickable === false ? undefined : `/projects/${collection}/${p.id}`}
                                    />
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}