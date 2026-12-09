import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 text-sm sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.
        </p>
        <div className="flex items-center gap-5">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white">
            <FiGithub size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white">
            <FiLinkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-white">
            <FiMail size={18} />
          </a>
          <a href="#home" className="ml-2 inline-flex items-center gap-1.5 hover:text-white">
            Back to top <FiArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
