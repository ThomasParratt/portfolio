import { useRef } from "react"
import { Link } from "react-router-dom"
import githubIcon from "../assets/GitHub_logo.svg"
import { buttonClass, chipClass } from "./linkButton"



// A thumbnail that opens its full, uncropped image in a lightbox. Beside the text of a
// featured card (xl up) its box fills the card's height and the whole image is fitted
// inside it, on thumb.bg (the image's edge colour) so the bands above and below blend in.
function Thumbnail({ p, fill, className = "" }) {
    const { thumb } = p
    const dialogRef = useRef(null)
    const fullSrc = thumb.full ?? p.image ?? thumb.src

    const open = () => dialogRef.current?.showModal()
    const close = () => dialogRef.current?.close()

    return (
        <div className={`relative ${className}`}>
            <button
                type="button"
                onClick={open}
                aria-label={`Enlarge ${p.title} screenshot`}
                style={{ background: thumb.bg ?? "#fff" }}
                className={`block w-full overflow-hidden rounded-xl border border-slate-200 cursor-zoom-in focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${fill ? "xl:absolute xl:inset-0" : ""}`}
            >
                <img
                    src={thumb.src}
                    width={thumb.width}
                    height={thumb.height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-auto ${fill ? "xl:h-full xl:object-contain" : ""}`}
                />
            </button>
            <dialog
                ref={dialogRef}
                aria-label={`${p.title} screenshot`}
                // A click outside the image lands on the dialog itself (the backdrop).
                onClick={(e) => { if (e.target === e.currentTarget) close() }}
                className="m-auto max-w-[95vw] max-h-[95vh] p-0 bg-transparent overflow-visible backdrop:bg-black/80"
            >
                <img
                    src={fullSrc}
                    alt={`${p.title} screenshot`}
                    decoding="async"
                    className="block w-auto h-auto max-w-[92vw] max-h-[88vh] rounded-xl border-2 border-white bg-white shadow-2xl"
                />
                <button
                    type="button"
                    onClick={close}
                    aria-label="Close"
                    className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white text-sky-900 text-2xl leading-none font-bold shadow-lg hover:bg-sky-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
                >
                    ×
                </button>
            </dialog>
        </div>
    )
}

export default function ProjectCard({p, detailTo, spanClass = ""}) {
    const displayClass = p.liveInternal ? "hidden lg:flex" : "flex";
    const featuredClass = p.featured ? "md:col-span-2" : spanClass;
    const sideBySide = p.featured && p.thumb;
    const layoutClass = sideBySide ? "xl:grid xl:grid-cols-2 xl:gap-6" : "";
    const clickableClass = detailTo ? "hover:-translate-y-1 hover:shadow-lg hover:border-sky-300 focus-within:-translate-y-1 focus-within:shadow-lg focus-within:border-sky-300" : "";

    const body = (
        <>
            {p.badge && (
                <span className="inline-block mb-2 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wide">{p.badge}</span>
            )}
            <h3 className="flex items-center gap-2 font-semibold text-xl text-slate-900">
                {p.logo && <img src={p.logo} alt="" aria-hidden="true" className="w-7 h-7 shrink-0" />}
                {p.title}
            </h3>
            <p className="text-sm text-slate-700 mt-2">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
                {p.tech.map(t=> <span key={t} className={chipClass}>{t}</span>)}
            </div>
        </>
    )

    return (
        <article className={`h-full flex-col gap-4 border border-slate-200 rounded-2xl p-4 shadow-sm transition bg-white ${displayClass} ${featuredClass} ${layoutClass} ${clickableClass}`}>
            {/* Image on top on mobile; on the right of featured cards from xl up, as tall as the text, so the title is read first */}
            {p.thumb && <Thumbnail p={p} fill={sideBySide} className={sideBySide ? "xl:order-last" : ""} />}
            <div className="flex flex-col flex-1 h-full">
                {detailTo ? (
                    <Link to={detailTo} className="block">{body}</Link>
                ) : body}
                <div className="mt-auto pt-4 flex gap-2">
                    {p.liveInternal && (
                        <Link to={p.liveInternal} className={buttonClass}>Live</Link>
                    )}
                    {p.live && (
                        <a href={p.live} target="_blank" rel="noopener noreferrer" className={buttonClass}>Live</a>
                    )}
                    {p.repo && (
                        <a href={p.repo} target="_blank" rel="noopener noreferrer" className={buttonClass}>
                            <img src={githubIcon} alt="" aria-hidden="true" className="w-4 h-4" />
                            Repo
                        </a>
                    )}
                </div>
            </div>
        </article>
    )
}
