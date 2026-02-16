import { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import SectionTitle from '../components/ui/SectionTitle';
import NeonButton from '../components/ui/NeonButton';
import Badge from '../components/ui/Badge';
import { profile } from '../data/portfolio';

const scoreLead = ({ budget, timeline, projectType }) => {
  let score = 45;
  if (Number(budget) >= 3000) score += 20;
  if (timeline === '2-4 weeks') score += 15;
  if (timeline === '1-2 months') score += 10;
  if (projectType === 'AI App') score += 15;
  return Math.min(score, 100);
};

const ContactPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
    budget: '2000',
    timeline: '2-4 weeks',
    projectType: 'AI App',
  });

  const leadScore = scoreLead(form);

  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="Hire Me"
        title="Contact + AI Client Qualification"
        description="Share your scope, timeline, and budget to get a quick delivery fit score."
      />

      <section className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <GlassCard className="space-y-3" hover={false}>
          <h3 className="font-display text-xl text-white">Contact Form</h3>
          <div className="grid gap-3 md:grid-cols-2">
            <input
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              placeholder="Name"
              className="rounded-xl border border-white/25 bg-panel/75 px-3 py-2 text-sm outline-none ring-electric/40 focus:ring"
            />
            <input
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              placeholder="Email"
              className="rounded-xl border border-white/25 bg-panel/75 px-3 py-2 text-sm outline-none ring-electric/40 focus:ring"
            />
          </div>
          <textarea
            rows={5}
            value={form.message}
            onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
            placeholder="Project details"
            className="w-full rounded-xl border border-white/25 bg-panel/75 px-3 py-2 text-sm outline-none ring-electric/40 focus:ring"
          />
          <NeonButton className="w-full">Send Inquiry</NeonButton>
        </GlassCard>

        <GlassCard className="space-y-3" hover={false}>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg text-white">AI Qualification Bot</h3>
            <Badge tone="pro">Auto Score</Badge>
          </div>
          <label className="space-y-1 text-sm">
            <span className="text-slate-300">Budget (USD)</span>
            <input
              type="number"
              value={form.budget}
              onChange={(event) => setForm((prev) => ({ ...prev, budget: event.target.value }))}
              className="w-full rounded-xl border border-white/25 bg-panel/75 px-3 py-2 outline-none ring-electric/40 focus:ring"
            />
          </label>
          <label className="space-y-1 text-sm">
            <span className="text-slate-300">Timeline</span>
            <select
              value={form.timeline}
              onChange={(event) => setForm((prev) => ({ ...prev, timeline: event.target.value }))}
              className="w-full rounded-xl border border-white/25 bg-panel/75 px-3 py-2 outline-none ring-electric/40 focus:ring"
            >
              <option>2-4 weeks</option>
              <option>1-2 months</option>
              <option>2+ months</option>
            </select>
          </label>
          <label className="space-y-1 text-sm">
            <span className="text-slate-300">Project Type</span>
            <select
              value={form.projectType}
              onChange={(event) => setForm((prev) => ({ ...prev, projectType: event.target.value }))}
              className="w-full rounded-xl border border-white/25 bg-panel/75 px-3 py-2 outline-none ring-electric/40 focus:ring"
            >
              <option>AI App</option>
              <option>Web Platform</option>
              <option>Automation Setup</option>
              <option>Consulting</option>
            </select>
          </label>

          <div className="rounded-xl border border-cyan/30 bg-cyan/10 p-3">
            <p className="text-xs text-cyan">Lead Score</p>
            <p className="text-2xl font-semibold text-white">{leadScore}/100</p>
            <p className="text-xs text-slate-300">
              Availability: <span className="text-white">{profile.availability}</span>
            </p>
          </div>
        </GlassCard>
      </section>
    </div>
  );
};

export default ContactPage;
