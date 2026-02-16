import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import SectionTitle from '../components/ui/SectionTitle';
import Badge from '../components/ui/Badge';
import { experiences, profile, skills } from '../data/portfolio';

const AboutPage = () => (
  <div className="space-y-8">
    <SectionTitle
      eyebrow="About"
      title="AI-focused Full-Stack Profile"
      description="Building AI SaaS-grade products with clean architecture, polished UX, and measurable outcomes."
    />

    <section className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
      <GlassCard className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-electric/70 text-xl font-semibold text-white">
            {profile.name
              .split(' ')
              .slice(0, 2)
              .map((part) => part[0])
              .join('')}
          </div>
          <div>
            <h3 className="font-display text-xl text-white">{profile.name}</h3>
            <p className="text-sm text-slate-300">{profile.role}</p>
            <Badge tone="pro" className="mt-2">
              AI Pro Engineer
            </Badge>
          </div>
        </div>
        <p className="text-sm text-slate-300">{profile.bio}</p>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/20 bg-white/12 p-3">
            <p className="text-xs text-slate-400">Experience</p>
            <p className="text-lg font-semibold text-white">{profile.yearsExperience}+ yrs</p>
          </div>
          <div className="rounded-xl border border-white/20 bg-white/12 p-3">
            <p className="text-xs text-slate-400">Projects</p>
            <p className="text-lg font-semibold text-white">{profile.projectsCompleted}+</p>
          </div>
          <div className="rounded-xl border border-white/20 bg-white/12 p-3">
            <p className="text-xs text-slate-400">AI Tools</p>
            <p className="text-lg font-semibold text-white">{profile.aiToolsUsed}</p>
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="mb-3 font-display text-xl text-white">AI Focus</h3>
        <ul className="space-y-2 text-sm text-slate-300">
          <li>Multi-agent workflow design for lead qualification and proposal automation.</li>
          <li>Prompt architecture with reusable templates and evaluation loops.</li>
          <li>Frontend systems for AI SaaS dashboards and copilots.</li>
          <li>Safe deployment patterns with feature flags and staged rollouts.</li>
        </ul>
      </GlassCard>
    </section>

    <section className="grid gap-4 lg:grid-cols-2">
      <GlassCard>
        <h3 className="mb-4 font-display text-xl text-white">Skills Dashboard</h3>
        <div className="space-y-4">
          {skills.map((skill) => (
            <div key={skill.name} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-300">{skill.name}</span>
                <span className="text-cyan">{skill.level}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="h-full rounded-full bg-electric"
                />
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="mb-4 font-display text-xl text-white">Experience Timeline</h3>
        <div className="space-y-4">
          {experiences.map((experience) => (
            <div key={experience.year} className="relative border-l border-white/25 pl-4">
              <span className="absolute -left-1.5 top-1 h-3 w-3 rounded-full bg-cyan" />
              <p className="text-xs text-slate-400">{experience.year}</p>
              <p className="text-sm font-medium text-white">{experience.title}</p>
              <p className="text-sm text-slate-300">{experience.details}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  </div>
);

export default AboutPage;
