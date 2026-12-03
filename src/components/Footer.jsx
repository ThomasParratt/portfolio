import linkedinIcon from "../assets/LinkedIn_logo.png"
import githubIcon from "../assets/GitHub_logo.svg"
import emailIcon from "../assets/email.svg"

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-slate-200 py-8">
      <p className="mb-4 flex justify-center text-lg text-sky-900 font-semibold">Let's connect!</p>
        <div className="mb-4 flex justify-center gap-5">
          <a
            href="https://www.linkedin.com/in/thomas-parratt-hive/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-8 h-8 transition hover:-translate-y-0.5"
            >
            <img src={linkedinIcon} alt="LinkedIn" className="w-full h-full" />
          </a>
          <a
            href="https://github.com/ThomasParratt"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-8 h-8 transition hover:-translate-y-0.5"
            >
            <img src={githubIcon} alt="GitHub" className="w-full h-full" />
          </a>
          <a 
            href="mailto:thomasparratt@googlemail.com" 
            className="w-8 h-8 transition hover:-translate-y-0.5"
            >
            <img src={emailIcon} alt="Email" className="w-full h-full" />
          </a>
        </div>
      <div className="max-w-6xl mx-auto px-6 text-center text-sm text-slate-600">
        © {new Date().getFullYear()} Thomas Parratt — Built with React + Vite
      </div>
    </footer>
  );
}
