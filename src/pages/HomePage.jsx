import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  CirclePlay,
  Code2,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Rocket,
  Sparkles,
  Youtube,
} from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import GlassCard from '../components/ui/GlassCard';
import SectionTitle from '../components/ui/SectionTitle';
import NeonButton from '../components/ui/NeonButton';
import Badge from '../components/ui/Badge';
import {
  aiSummary,
  certifications,
  experiences,
  impactStats,
  profile,
  projects,
  services,
  skills,
  social,
  techStack,
} from '../data/portfolio';

const Statistic = ({ label, value }) => (
  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{label}</p>
    <p className="text-2xl font-semibold text-white">{value}</p>
  </div>
);

const SocialBadge = ({ label, icon, href }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1 text-xs text-slate-200 transition hover:border-electric hover:text-white"
  >
    {icon}
    {label}
  </a>
);

const capabilityCards = [
  {
    icon: Bot,
    title: 'AI Assistant-Driven Portfolio',
    description: 'Visitors can ask about your skills, projects, and hiring directly via AI chat.',
  },
  {
    icon: Code2,
    title: 'Full-Stack Product Delivery',
    description: 'Laravel, Node, React, Flutter, Firebase, and production-grade deployment workflows.',
  },
  {
    icon: Sparkles,
    title: 'Automation + Integrations',
    description: 'API integrations, database sync, and workflow automation for faster business delivery.',
  },
  {
    icon: Rocket,
    title: 'Freelance Execution Focus',
    description: 'Fast iteration cycles, measurable outcomes, and clear engineering communication.',
  },
];

const HomePage = () => {
  useOutletContext();
  const [activeFilter, setActiveFilter] = useState('All');

  const projectFilters = useMemo(() => {
    const dynamicFilters = Array.from(new Set(projects.map((project) => project.category)));
    return ['All', ...dynamicFilters];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const openChat = () => window.dispatchEvent(new Event('open-ai-chat'));

  return (
    <div className="space-y-10">
      <section
        id="home"
        className="grid gap-6 rounded-3xl border border-white/10 bg-panel/80 p-6 shadow-2xl xl:grid-cols-[1.1fr_0.9fr]"
      >
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Durga Prasad Ganta</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white md:text-5xl">
            {profile.tagline}
          </h1>
          <p className="max-w-2xl text-sm text-slate-300 md:text-base">{profile.bio}</p>
          <div className="flex flex-wrap gap-3">
            <a href="https://wa.me/917731991618" target="_blank" rel="noreferrer">
            <NeonButton>Let's Connect</NeonButton>
          </a>
            <a href="#projects">
              <NeonButton variant="ghost">View Projects</NeonButton>
            </a>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <Statistic label="Experience" value={`${profile.yearsExperience}+ yrs`} />
            <Statistic label="Projects" value={`${profile.projectsCompleted}+ shipped`} />
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
            <p className="font-semibold text-white">Specialized in</p>
            <p className="text-slate-400">React, Flutter, Laravel, AI automations, and UX-driven dashboards.</p>
          </div>
          <div className="rounded-2xl border-l-4 border-electric/50 bg-white/5 p-4 text-left text-xs text-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
            <p className="text-[0.65rem] uppercase tracking-[0.3em] text-slate-400">Profile</p>
            <p className="text-sm font-semibold text-white">&gt; {profile.name}</p>
            <p className="text-sm font-semibold text-white">&gt; Role: {profile.role}</p>
            <p className="text-sm font-semibold text-white">&gt; Location: {profile.location}</p>
            <p className="text-sm font-semibold text-white">&gt; Contact: {profile.email}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <SocialBadge label="YouTube" icon={<Youtube className="h-3 w-3" />} href={social.links.youtube} />
            <SocialBadge label="LinkedIn" icon={<Linkedin className="h-3 w-3" />} href={social.links.linkedin} />
          </div>
        </div>

        <div className="space-y-5 text-center">
          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <img
                src={profile.profileImage}
                alt={profile.profileImageAlt}
                className="h-full w-full max-h-[620px] rounded-2xl object-cover"
                loading="eager"
              />
            </div>
            
          </div>
          
        </div>
      </section>

      <section>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {impactStats.map((stat) => (
            <GlassCard key={stat.label} className="space-y-2" hover={false}>
              <p className="text-xs uppercase tracking-[0.16em] text-cyan/90">{stat.label}</p>
              <p className="font-display text-3xl text-white">{stat.value}</p>
              <p className="text-xs text-slate-300">{stat.detail}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle eyebrow="AI-Powered Services" title="How I Build Products" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {capabilityCards.map((item) => (
            <GlassCard key={item.title} className="space-y-3">
              <item.icon className="h-5 w-5 text-electric" />
              <h3 className="font-display text-base text-white">{item.title}</h3>
              <p className="text-sm text-slate-300">{item.description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="projects" className="space-y-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            eyebrow="Portfolio Projects"
            title="Real Projects from Resume"
            description="Production and internship projects delivered across AI, web, and mobile use-cases."
          />
          <div className="flex flex-wrap gap-2">
            {projectFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-1.5 text-sm transition ${
                activeFilter === filter
                  ? 'bg-electric text-slate-900 shadow-[0_8px_22px_rgba(0,0,0,0.35)]'
                  : 'bg-white/12 text-slate-300 hover:bg-white/18'
              }`}
            >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {filteredProjects.map((project) => (
            <GlassCard key={project.id} className="space-y-3 p-4">
              <div className="h-40 overflow-hidden rounded-xl border border-white/20">
                <img src={project.image} alt={project.name} className="h-full w-full object-cover" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-base text-white">{project.name}</h3>
                <p className="text-sm text-slate-300">{project.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </div>
              <button onClick={openChat} className="text-sm text-electric transition hover:text-cyan">
                Ask AI about this project
              </button>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="services" className="space-y-5">
        <SectionTitle
          eyebrow="Freelance Services"
          title="What I Offer"
          description="Service offerings aligned to your startup, business, or product requirements."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <GlassCard key={service.title} className="overflow-hidden p-0">
              <div className="h-40 w-full overflow-hidden border-b border-white/20">
                <img src={service.image} alt={service.title} className="h-full w-full object-cover" />
              </div>
              <div className="space-y-2 p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg text-white">{service.title}</h3>
                  <Badge>{service.price}</Badge>
                </div>
                <p className="text-sm text-slate-300">{service.description}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="skills" className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <GlassCard className="space-y-4" hover={false}>
          <SectionTitle eyebrow="Skills" title="Technical Skills Dashboard" />
          <div className="space-y-3">
            {skills.map((skill) => (
              <div key={skill.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>{skill.name}</span>
                  <span className="text-cyan">{skill.level}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7 }}
                    className="h-full rounded-full bg-electric"
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="space-y-4">
          <GlassCard className="space-y-3" hover={false}>
            <h3 className="font-display text-xl text-white">Tech Stack Freelancer</h3>
            <div className="space-y-3">
              {Object.entries(techStack).map(([group, items]) => (
                <div key={group} className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-400">{group}</p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <Badge key={item}>{item}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="space-y-3" hover={false}>
            <h3 className="font-display text-xl text-white">Certifications </h3>
            <div className="space-y-2">
              {certifications.map((certification) => (
                <div key={certification} className="rounded-xl border border-white/20 bg-white/12 p-2 text-sm text-slate-200">
                  {certification}
                </div>
              ))}
            </div>
            
          </GlassCard>
        </div>
      </section>

      <section className="space-y-4">
        <SectionTitle eyebrow="Experience" title="Professional Timeline" />
        <div className="grid gap-4 md:grid-cols-2">
          {experiences.map((experience) => (
            <GlassCard key={experience.year} className="space-y-2" hover={false}>
              <p className="text-xs text-cyan">{experience.year}</p>
              <h3 className="font-display text-lg text-white">{experience.title}</h3>
              <p className="text-sm text-slate-300">{experience.details}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="social" className="space-y-5">
        <SectionTitle
          eyebrow="Creator Hub"
          title="YouTube + Instagram + LinkedIn"
          description="Real profile links connected to your tech creator presence."
        />

        <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
          <GlassCard className="space-y-4" hover={false}>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl text-white">YouTube Channel: @sinnihc</h3>
              <a href={social.links.youtube} target="_blank" rel="noreferrer">
                <NeonButton variant="ghost">
                  <CirclePlay className="mr-2 inline h-4 w-4" /> Visit Channel
                </NeonButton>
              </a>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {social.youtubeHighlights.map((item) => (
                <div key={item.title} className="rounded-xl border border-white/20 bg-white/12 p-3">
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-300">{item.focus}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-300">{aiSummary}</p>
          </GlassCard>

          <GlassCard className="space-y-4" hover={false}>
            <h3 className="font-display text-xl text-white">Social Profiles</h3>
            <a
              href={social.links.youtube}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/20 bg-white/12 px-3 py-2 text-sm text-slate-200 transition hover:bg-white/18"
            >
              <span className="inline-flex items-center gap-2">
                <Youtube className="h-4 w-4 text-red-400" /> YouTube
              </span>
              <span className="text-xs text-slate-400">@sinnihc</span>
            </a>
            <a
              href={social.links.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/20 bg-white/12 px-3 py-2 text-sm text-slate-200 transition hover:bg-white/18"
            >
              <span className="inline-flex items-center gap-2">
                <Instagram className="h-4 w-4 text-pink-400" /> Instagram
              </span>
              <span className="text-xs text-slate-400">@sinnihc</span>
            </a>
            <a
              href={social.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/20 bg-white/12 px-3 py-2 text-sm text-slate-200 transition hover:bg-white/18"
            >
              <span className="inline-flex items-center gap-2">
                <Linkedin className="h-4 w-4 text-sky-400" /> LinkedIn
              </span>
              <span className="text-xs text-slate-400">/in/dpprasad</span>
            </a>

            <div className="grid grid-cols-3 gap-2">
              {social.instagramHighlights.map((item) => (
                <a
                  key={item.id}
                  href={social.links.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-white/20 bg-white/12 p-2 text-[11px] text-slate-300 transition hover:bg-white/18"
                >
                  {item.title}
                </a>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      <section id="contact" className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <GlassCard className="space-y-4" hover={false}>
          <SectionTitle
            eyebrow="Contact Me"
            title="Let’s Discuss Your Project"
            description="Share your requirements and I will provide a practical implementation approach."
          />
          <div className="grid gap-3 md:grid-cols-2">
            <input
              placeholder="Your Name"
              className="rounded-xl border border-white/25 bg-panel/75 px-3 py-2 text-sm outline-none ring-electric/40 focus:ring"
            />
            <input
              placeholder="Your Email"
              className="rounded-xl border border-white/25 bg-panel/75 px-3 py-2 text-sm outline-none ring-electric/40 focus:ring"
            />
          </div>
          <textarea
            rows={5}
            placeholder="Project scope, budget, and timeline"
            className="w-full rounded-xl border border-white/25 bg-panel/75 px-3 py-2 text-sm outline-none ring-electric/40 focus:ring"
          />
          <div className="flex flex-wrap gap-3">
            <NeonButton>Send Inquiry</NeonButton>
          <a href="https://wa.me/917731991618" target="_blank" rel="noreferrer">
            <NeonButton variant="ghost">Let&apos;s Connect</NeonButton>
          </a>
          </div>
        </GlassCard>

        <GlassCard className="space-y-3" hover={false}>
          <h3 className="font-display text-lg text-white">Direct Contact</h3>
          <a href={`mailto:${profile.email}`} className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/12 px-3 py-2 text-sm text-slate-200">
            <Mail className="h-4 w-4 text-electric" />
            {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/12 px-3 py-2 text-sm text-slate-200">
            <Phone className="h-4 w-4 text-violet" />
            {profile.phone}
          </a>
          <a
            href={social.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/12 px-3 py-2 text-sm text-slate-200"
          >
            <Linkedin className="h-4 w-4 text-sky-400" />
            LinkedIn Profile
          </a>
          <div className="rounded-xl border border-cyan/25 bg-cyan/10 p-3">
            <p className="text-xs uppercase tracking-[0.16em] text-cyan">Status</p>
            <p className="text-sm text-white">Available for freelance collaborations.</p>
          </div>
        </GlassCard>
      </section>
    </div>
  );
};

export default HomePage;
