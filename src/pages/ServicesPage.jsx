import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import GlassCard from '../components/ui/GlassCard';
import SectionTitle from '../components/ui/SectionTitle';
import NeonButton from '../components/ui/NeonButton';
import Badge from '../components/ui/Badge';
import Skeleton from '../components/ui/Skeleton';
import { proposalPrompt } from '../ai/prompts';
import { services } from '../data/portfolio';
import { runAgent } from '../services/agentOrchestrator';

const ServicesPage = () => {
  const { proEnabled } = useOutletContext();
  const [requirement, setRequirement] = useState('');
  const [proposal, setProposal] = useState('Enter a client requirement to generate an AI proposal preview.');
  const [loading, setLoading] = useState(false);

  const generateProposal = async () => {
    if (!requirement.trim()) return;

    setLoading(true);
    setProposal('');
    try {
      await runAgent({
        agentId: 'portfolioExplainer',
        message: `${proposalPrompt} Requirement: ${requirement}`,
        context: { services },
        pro: proEnabled,
        onToken: (token) => setProposal((prev) => `${prev}${token}`),
      });
    } catch (error) {
      setProposal('Proposal generation failed. Check AI API settings or use mock mode.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="Freelancing"
        title="Services + AI Proposal Generator"
        description="Service cards, pricing guidance, and AI-generated proposal previews."
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {services.map((service) => (
          <GlassCard key={service.title} className="space-y-3">
            <h3 className="font-display text-lg text-white">{service.title}</h3>
            <p className="text-sm text-slate-300">{service.description}</p>
            <Badge>{service.price}</Badge>
          </GlassCard>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <GlassCard className="space-y-3" hover={false}>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl text-white">AI Proposal Generator</h3>
            {!proEnabled && <Badge tone="locked">Pro-enhanced</Badge>}
          </div>
          <textarea
            value={requirement}
            onChange={(event) => setRequirement(event.target.value)}
            rows={6}
            placeholder="Example: Build an AI support portal with chatbot, dashboard, and lead qualification flow."
            className="w-full rounded-xl border border-white/25 bg-panel/75 p-3 text-sm outline-none ring-electric/40 transition focus:ring"
          />
          <NeonButton onClick={generateProposal} className="w-full">
            Generate Proposal Preview
          </NeonButton>
        </GlassCard>

        <GlassCard className="space-y-3" hover={false}>
          <h3 className="font-display text-xl text-white">Output Preview</h3>
          <div className="min-h-52 rounded-xl border border-white/20 bg-panel/55 p-3 text-sm text-slate-200">
            {loading && !proposal ? <Skeleton className="h-36 w-full" /> : proposal}
          </div>
        </GlassCard>
      </section>

      <GlassCard className="space-y-2" hover={false}>
        <h3 className="font-display text-lg text-white">Pricing (UI Only)</h3>
        <p className="text-sm text-slate-300">Custom sprint pricing based on scope, integrations, and AI depth.</p>
      </GlassCard>
    </div>
  );
};

export default ServicesPage;
