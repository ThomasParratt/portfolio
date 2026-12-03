import { useState, useRef, useEffect } from 'react'
import Projects from './Projects'
import portrait from '../assets/portrait.webp'
import PongGameFace from '../games/PongGameFace'
import { useLocation } from "react-router-dom"
import { Link } from "react-router-dom"
import linkedinIcon from "../assets/LinkedIn_logo.png"
import githubIcon from "../assets/GitHub_logo.svg"
import emailIcon from "../assets/email.svg"

export default function Home() {
    const [showPong, setShowPong] = useState(false);
    const [boxSize, setBoxSize] = useState({ width: 0, height: 0, top: 0, left: 0 });
    const boxRef = useRef(null);
    const location = useLocation();

    // Hide Pong overlay when route changes
    useEffect(() => {
        setShowPong(false);
    }, [location]);

    const handleShowPong = () => {
        if (window.innerWidth < 1024) return;
        if (boxRef.current) {
            const rect = boxRef.current.getBoundingClientRect();
            setBoxSize({
                width: rect.width,
                height: rect.height,
                top: rect.top + window.scrollY,
                left: rect.left + window.scrollX
            });
        }
        setShowPong(true);
    };

    return (
        <section className="pt-12 pb-12 relative">
            <section className="mt-8">
                <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <article
                        ref={boxRef}
                        className={`relative min-h-[500px] md:col-span-2 rounded-2xl p-6 transition cursor-pointer ring-sky-300 grid gap-10 md:grid-cols-[1fr_auto] items-center ${showPong ? "ring-1" : ""}`} onClick={handleShowPong}
                    >
                        <div className="flex flex-col gap-6">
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
                                <Link to="/projects" className="font-semibold text-sky-900 underline underline-offset-2 hover:text-sky-600" onClick={(e) => e.stopPropagation()}>projects</Link>{" "}
                                and{" "}
                                <a href="mailto:thomasparratt@googlemail.com" className="font-semibold text-sky-900 underline underline-offset-2 hover:text-sky-600" onClick={(e) => e.stopPropagation()}>
                                    contact
                                </a>{" "}me if you have any enquiries, questions, or feedback.
                            </p>

                            <div className="flex gap-5" onClick={(e) => e.stopPropagation()}>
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
                        </div>

                        {/* Photo, first on small screens; hidden (but still taking its space) while Pong is playing */}
                        <div className={`relative order-first md:order-none mx-auto w-56 md:w-72 lg:w-80 ${showPong ? "invisible" : ""}`}>
                            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl bg-sky-200" />
                            <img
                                src={portrait}
                                width={640}
                                height={1020}
                                alt="Tom Parratt"
                                className="relative w-full aspect-[4/5] object-cover object-[50%_30%] rounded-3xl shadow-xl"
                            />
                        </div>
                    </article>

                </div>
            </section>

            <Projects />
            
            {/* Pong overlay */}
            {showPong && boxSize.width > 0 && (
                <div
                    className="absolute z-50 pointer-events-none"
                    style={{
                        width: boxSize.width,
                        height: boxSize.height,
                        top: boxSize.top,
                        left: boxSize.left
                    }}
                >
                    <PongGameFace width={boxSize.width} height={boxSize.height} />
                </div>
            )}
        </section>
    );
}
