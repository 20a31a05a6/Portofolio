import { NavLink } from 'react-router-dom';
import { Bot, Briefcase, Contact, Home, LayoutDashboard } from 'lucide-react';

const tabs = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/projects', icon: Briefcase, label: 'Projects' },
  { to: '/services', icon: Bot, label: 'AI' },
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dash' },
  { to: '/contact', icon: Contact, label: 'Hire' },
];

const MobileTabBar = () => (
  <div className="glass fixed bottom-3 left-3 right-3 z-40 grid grid-cols-5 rounded-3xl border border-white/25 p-2 lg:hidden">
    {tabs.map((tab) => (
      <NavLink
        key={tab.to}
        to={tab.to}
        className={({ isActive }) =>
          `flex flex-col items-center rounded-xl px-2 py-1 text-[10px] transition ${
            isActive ? 'bg-white/15 text-electric' : 'text-slate-400'
          }`
        }
      >
        <tab.icon className="h-4 w-4" />
        {tab.label}
      </NavLink>
    ))}
  </div>
);

export default MobileTabBar;
