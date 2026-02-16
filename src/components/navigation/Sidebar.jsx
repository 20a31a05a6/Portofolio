import { NavLink } from 'react-router-dom';
import { Bot, Briefcase, CircleDollarSign, Contact, Home, LayoutDashboard, User, Waves } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/about', label: 'About', icon: User },
  { to: '/projects', label: 'Projects', icon: Briefcase },
  { to: '/services', label: 'Services', icon: CircleDollarSign },
  { to: '/social', label: 'Social Hub', icon: Waves },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/contact', label: 'Hire Me', icon: Contact },
];

const Sidebar = () => (
  <aside className="glass fixed left-4 top-4 z-40 hidden h-[calc(100vh-2rem)] w-[240px] flex-col rounded-3xl border border-white/25 p-4 lg:flex">
      <div className="mb-8 flex items-center gap-2 px-2">
        <div className="rounded-xl bg-electric/80 p-2">
          <Bot className="h-4 w-4 text-slate-950" />
        </div>
      <div>
        <p className="font-display text-sm font-semibold text-white">AI Freelance Portal</p>
        <p className="text-xs text-slate-400">AI-first Product Profile</p>
      </div>
    </div>

    <nav className="space-y-1">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `group flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
              isActive
                ? 'bg-electric/40 text-white'
                : 'text-slate-300 hover:bg-white/12 hover:text-white'
            }`
          }
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </NavLink>
      ))}
    </nav>

    <div className="mt-auto rounded-2xl border border-cyan/35 bg-cyan/15 p-3">
      <p className="text-xs text-cyan">AI Pro Enabled</p>
      <p className="mt-1 text-xs text-slate-300">Advanced agent workflows unlocked.</p>
    </div>
  </aside>
);

export default Sidebar;
