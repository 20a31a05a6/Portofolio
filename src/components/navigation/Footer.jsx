import { Instagram, Linkedin, Youtube } from 'lucide-react';
import { profile, social } from '../../data/portfolio';

const Footer = () => (
  <footer className="mt-12 border-t border-white/20 py-8">
    <div className="flex flex-col gap-4 text-sm text-slate-300 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-display text-white">{profile.name}</p>
        <p className="text-xs text-slate-400">Freelancer · Full-Stack Developer · AI Builder · Tech Creator</p>
      </div>

      <div className="flex items-center gap-2">
        <a href="#projects" className="rounded-full px-3 py-1 transition hover:bg-white/12 hover:text-white">
          Projects
        </a>
        <a href="#services" className="rounded-full px-3 py-1 transition hover:bg-white/12 hover:text-white">
          Services
        </a>
        <a href="#skills" className="rounded-full px-3 py-1 transition hover:bg-white/12 hover:text-white">
          Skills
        </a>
        <a href="#contact" className="rounded-full px-3 py-1 transition hover:bg-white/12 hover:text-white">
          Contact
        </a>
      </div>

      <div className="flex items-center gap-2 text-slate-400">
        <a
          href={social.links.youtube}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/20 p-2 transition hover:border-electric/45 hover:text-white"
        >
          <Youtube className="h-4 w-4" />
        </a>
        <a
          href={social.links.instagram}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/20 p-2 transition hover:border-violet/45 hover:text-white"
        >
          <Instagram className="h-4 w-4" />
        </a>
        <a
          href={social.links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/20 p-2 transition hover:border-cyan/45 hover:text-white"
        >
          <Linkedin className="h-4 w-4" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
