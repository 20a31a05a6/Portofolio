import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import GlassCard from '../components/ui/GlassCard';
import SectionTitle from '../components/ui/SectionTitle';
import Badge from '../components/ui/Badge';
import NeonButton from '../components/ui/NeonButton';
import { agentList } from '../ai/agents';
import { projects } from '../data/portfolio';

const DashboardPage = () => {
  const { proEnabled, flags } = useOutletContext();
  const [agentState, setAgentState] = useState(
    Object.fromEntries(agentList.map((agent) => [agent.id, !agent.proOnly || proEnabled])),
  );
  const [promptDraft, setPromptDraft] = useState('Tune your assistant tone to concise, practical, and conversion-focused output.');

  const toggleAgent = (id) => {
    setAgentState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="Owner Dashboard"
        title="Project Ops + AI Analytics"
        description="Control AI agents, chatbot prompts, and premium feature behavior."
      />

      <section className="grid gap-4 md:grid-cols-3">
        <GlassCard hover={false}>
          <p className="text-xs text-slate-400">AI Usage</p>
          <p className="mt-2 font-display text-3xl text-white">1,284</p>
          <p className="text-xs text-slate-300">Requests this month</p>
        </GlassCard>
        <GlassCard hover={false}>
          <p className="text-xs text-slate-400">Chatbot Interactions</p>
          <p className="mt-2 font-display text-3xl text-white">392</p>
          <p className="text-xs text-slate-300">+19% vs last month</p>
        </GlassCard>
        <GlassCard hover={false}>
          <p className="text-xs text-slate-400">Leads Generated</p>
          <p className="mt-2 font-display text-3xl text-white">37</p>
          <p className="text-xs text-slate-300">12 qualified leads</p>
        </GlassCard>
      </section>

      <section>
        <GlassCard className="space-y-3" hover={false}>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg text-white">Project Management</h3>
            <Badge>Owner View</Badge>
          </div>
          <div className="grid gap-2">
            {projects.map((project, idx) => (
              <div
                key={project.id}
                className="flex items-center justify-between rounded-xl border border-white/20 bg-white/12 p-3 text-sm"
              >
                <div>
                  <p className="text-white">{project.name}</p>
                  <p className="text-xs text-slate-400">{project.category}</p>
                </div>
                <Badge tone={idx % 2 === 0 ? 'pro' : 'default'}>
                  {idx % 2 === 0 ? 'In Progress' : 'Active'}
                </Badge>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <GlassCard className="space-y-4" hover={false}>
          <h3 className="font-display text-lg text-white">AI Agent Control</h3>
          {agentList.map((agent) => {
            const locked = agent.proOnly && !proEnabled;
            return (
              <div key={agent.id} className="flex items-center justify-between rounded-xl border border-white/20 bg-white/12 p-3">
                <div>
                  <p className="text-sm text-white">{agent.name}</p>
                  <p className="text-xs text-slate-400">{agent.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  {locked && <Badge tone="locked">Locked</Badge>}
                  <button
                    onClick={() => !locked && toggleAgent(agent.id)}
                    className={`h-6 w-11 rounded-full p-1 transition ${
                      agentState[agent.id] ? 'bg-cyan/60' : 'bg-white/15'
                    } ${locked ? 'cursor-not-allowed opacity-60' : ''}`}
                  >
                    <span
                      className={`block h-4 w-4 rounded-full bg-white transition ${
                        agentState[agent.id] ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </GlassCard>

        <GlassCard className="space-y-3" hover={false}>
          <h3 className="font-display text-lg text-white">Chatbot Training + Prompt Management</h3>
          <textarea
            rows={10}
            value={promptDraft}
            onChange={(event) => setPromptDraft(event.target.value)}
            className="w-full rounded-xl border border-white/25 bg-panel/75 p-3 text-sm outline-none ring-electric/40 focus:ring"
          />
          <NeonButton className="w-full">Save Prompt Draft</NeonButton>
        </GlassCard>
      </section>

      <GlassCard className="space-y-3" hover={false}>
        <h3 className="font-display text-lg text-white">Pro Feature Toggles</h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {Object.entries(flags).map(([flag, enabled]) => (
            <div key={flag} className="rounded-xl border border-white/20 bg-white/12 p-3 text-sm">
              <p className="text-slate-200">{flag}</p>
              <p className={enabled ? 'text-cyan' : 'text-amber-300'}>{enabled ? 'Enabled' : 'Disabled'}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default DashboardPage;
