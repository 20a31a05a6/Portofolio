import NeonButton from '../ui/NeonButton';

const sectionLinks = [
  { href: '#home', label: 'Home' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#skills', label: 'Skills' },
  { href: '#social', label: 'Social' },
  { href: '#contact', label: 'Hire Me' },
];

const TopNav = () => (
  <header className="sticky top-0 z-40 border-b border-white/10 bg-panel/90 backdrop-blur-xl">
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
      <a href="#home" className="font-display text-base font-semibold">
        <span className="text-electric">
          DP Portfolio
        </span>
      </a>

      <nav className="hidden items-center gap-2 text-sm text-slate-300 lg:flex">
        {sectionLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="rounded-full px-3 py-1.5 transition hover:bg-white/12 hover:text-white"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <a href="https://wa.me/917731991618" target="_blank" rel="noreferrer">
          <NeonButton>Hire Me</NeonButton>
        </a>
      </div>
    </div>
  </header>
);

export default TopNav;
