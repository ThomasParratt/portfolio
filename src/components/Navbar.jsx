import { useState, useEffect } from 'react'
import { Link, NavLink } from "react-router-dom"

const pages = [
    { to: "/", label: "Home", end: true },
    { to: "/about", label: "About" },
    { to: "/projects", label: "Projects" },
]

// The current page is underlined. Home needs `end` so it doesn't match every page;
// Projects stays underlined on a project's detail page.
const desktopLinkClass = ({ isActive }) =>
    `text-base font-semibold underline-offset-8 decoration-2 hover:underline ${isActive ? "text-sky-950 underline" : "text-sky-700"}`
const mobileLinkClass = ({ isActive }) =>
    isActive ? "text-sky-950 underline underline-offset-8 decoration-2" : "text-sky-700"

// The "TP" mark from the favicon, drawn in the site's dark blue (sky-900).
function LogoMark({ className }) {
    return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
            <rect width="64" height="64" rx="14" fill="#0c4a6e" />
            <g fill="#ffffff">
                <rect x="12.5" y="21" width="18" height="6" />
                <rect x="18.5" y="21" width="6" height="22" />
                <rect x="33.5" y="21" width="6" height="22" />
            </g>
            <path d="M36.5 24H43a5 5 0 0 1 0 10H36.5" fill="none" stroke="#ffffff" strokeWidth="6" />
        </svg>
    )
}

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false) // mobile menu state

    useEffect(() => {
        function onScroll() {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <header className={`fixed w-full z-30 transition-all ${scrolled ? 'bg-white/80 backdrop-blur shadow-sm' : 'bg-transparent'}`}>
            <nav className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
                <div className="text-xl font-bold text-sky-900">
                    <Link to="/" className="flex items-center gap-2.5">
                        <LogoMark className="w-8 h-8 shrink-0" />
                        Thomas Parratt
                    </Link>
                </div>

                {/* Desktop menu */}
                <ul className="hidden md:flex gap-6 items-center text-sm">
                    {pages.map(({ to, label, end }) => (
                        <li key={to}><NavLink to={to} end={end} className={desktopLinkClass}>{label}</NavLink></li>
                    ))}
                    {/*<li><Link to="/jacob" className="hover:underline text-orange-600 text-lg font-semibold">Jacob's stuff</Link></li>*/}
                </ul>

                {/* Mobile menu button */}
                <div className="md:hidden">
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="flex items-center focus:outline-none"
                        aria-label="Toggle menu"
                    >
                        {/* Hamburger icon */}
                        <div className="flex flex-col justify-center gap-1.5 w-6 h-5">
                            <div className="w-6 h-0.5 bg-sky-900 transition-all origin-center" style={{ transform: menuOpen ? 'translateY(8px) rotate(45deg)' : 'none' }} />
                            <div className="w-6 h-0.5 bg-sky-900 transition-all" style={{ opacity: menuOpen ? 0 : 1 }} />
                            <div className="w-6 h-0.5 bg-sky-900 transition-all" style={{ transform: menuOpen ? 'translateY(-8px) rotate(-45deg)' : 'none' }} />
                        </div>
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="md:hidden bg-white/95 backdrop-blur shadow-md">
                    <ul className="flex flex-col gap-4 p-6 text-lg font-semibold text-sky-900">
                        {pages.map(({ to, label, end }) => (
                            <li key={to}><NavLink to={to} end={end} className={mobileLinkClass} onClick={() => setMenuOpen(false)}>{label}</NavLink></li>
                        ))}
                        {/*<li><Link to="/jacob" onClick={() => setMenuOpen(false)}>Jacob's stuff</Link></li>*/}
                    </ul>
                </div>
            )}
        </header>
    )
}
