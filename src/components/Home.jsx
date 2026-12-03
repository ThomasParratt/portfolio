import { useState, useRef, useEffect } from 'react'
import Projects from './Projects'
import portrait from '../assets/portrait.webp'
import PongGameFace from '../games/PongGameFace'
import { Link } from "react-router-dom"
import linkedinIcon from "../assets/LinkedIn_logo.png"
import githubIcon from "../assets/GitHub_logo.svg"
import emailIcon from "../assets/email.svg"

export default function Home() {
    // The size the game is played at: the hero's size when it was opened. null while closed.
    const [pongSize, setPongSize] = useState(null);
    const showPong = pongSize !== null;
    const boxRef = useRef(null);
    const playRef = useRef(null);
    const closeRef = useRef(null);
    const wasOpen = useRef(false);

    const openPong = () => {
        const rect = boxRef.current.getBoundingClientRect();
        setPongSize({ width: Math.round(rect.width), height: Math.round(rect.height) });
    };
    const closePong = () => setPongSize(null);

    // Move focus into the game when it opens, and back to the Play button when it closes
    useEffect(() => {
        if (showPong) closeRef.current?.focus();
        else if (wasOpen.current) playRef.current?.focus();
        wasOpen.current = showPong;
    }, [showPong]);

    // The game is drawn at a fixed size, so close it if the window is resized
    useEffect(() => {
        if (!showPong) return;
        window.addEventListener('resize', closePong);
        return () => window.removeEventListener('resize', closePong);
    }, [showPong]);

    return (
        <section className="pt-12 pb-12 relative">
            <section className="mt-8">
                <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <article
                        ref={boxRef}
                        className="relative min-h-[500px] md:col-span-2 rounded-2xl p-6 grid gap-10 md:grid-cols-[1fr_auto] items-center"
                    >
                        {/* Hidden (but still taking its space) while Pong is playing, like the photo */}
                        <div className={`flex flex-col gap-6 ${showPong ? "invisible" : ""}`}>
                            <div>
                                <h1 className="text-5xl md:text-7xl lg:text-8xl text-sky-900 font-bold">
                                    Hi, I'm Tom.
                                </h1>
                                <p className="mt-4 text-lg md:text-2xl font-bold uppercase tracking-wide text-sky-700">
                                    Full-Stack Developer · Helsinki
                                </p>
                            </div>
                            <p className="max-w-xl text-xl md:text-2xl font-medium leading-relaxed text-sky-950">
                                I build robust, full-stack architectures engineered to solve real-world problems.
                            </p>
                            <p className="max-w-xl text-lg md:text-xl text-slate-700 leading-relaxed">
                                Take a look at my{" "}
                                <Link to="/projects" className="font-semibold text-sky-900 underline underline-offset-2 hover:text-sky-600">projects</Link>{" "}
                                and{" "}
                                <a href="mailto:thomasparratt@googlemail.com" className="font-semibold text-sky-900 underline underline-offset-2 hover:text-sky-600">
                                    contact
                                </a>{" "}me if you have any enquiries, questions, or feedback.
                            </p>

                            <div className="flex gap-5">
                                <a href="https://www.linkedin.com/in/thomas-parratt-hive/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-12 h-12 transition hover:-translate-y-0.5">
                                    <img src={linkedinIcon} alt="LinkedIn" className="w-full h-full" />
                                </a>
                                <a href="https://github.com/ThomasParratt" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-12 h-12 transition hover:-translate-y-0.5">
                                    <img src={githubIcon} alt="GitHub" className="w-full h-full" />
                                </a>
                                <a href="mailto:thomasparratt@googlemail.com" className="w-12 h-12 transition hover:-translate-y-0.5">
                                    <img src={emailIcon} alt="Email" className="w-full h-full" />
                                </a>
                            </div>

                            {/* Pong needs a keyboard, so it is offered on large screens only */}
                            <button
                                ref={playRef}
                                type="button"
                                onClick={openPong}
                                className="hidden lg:inline-flex self-start items-center gap-2 px-3 py-1.5 rounded-md border border-sky-200 bg-white text-sky-800 text-sm font-semibold transition hover:border-sky-400 hover:bg-sky-50"
                            >
                                <span aria-hidden="true">🏓</span> Play Pong
                            </button>
                        </div>

                        {/* Photo, first on small screens; hidden (but still taking its space) while Pong is playing */}
                        <div className={`relative order-first md:order-none mx-auto w-56 md:w-72 lg:w-80 ${showPong ? "invisible" : ""}`}>
                            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl bg-sky-200" />
                            <img
                                src={portrait}
                                width={640}
                                height={1020}
                                alt="Tom Parratt"
                                className="relative w-full aspect-[3/4] object-cover object-[50%_35%] rounded-3xl shadow-xl"
                            />
                        </div>

                        {showPong && (
                            <div className="absolute inset-0 z-20" role="dialog" aria-label="Pong: use the up and down arrow keys, Escape to close">
                                <PongGameFace width={pongSize.width} height={pongSize.height} onClose={closePong} />
                                <button
                                    ref={closeRef}
                                    type="button"
                                    onClick={closePong}
                                    className="absolute top-3 right-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-sky-200 bg-white text-sky-800 text-sm font-semibold shadow-sm transition hover:border-sky-400 hover:bg-sky-50"
                                >
                                    Close <kbd className="text-xs text-slate-500 font-sans">Esc</kbd>
                                </button>
                                <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-sm text-slate-600">Move your paddle with ↑ and ↓</p>
                            </div>
                        )}
                    </article>

                </div>
            </section>

            <Projects />
        </section>
    );
}
