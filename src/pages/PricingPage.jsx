import GlassCard from '../components/ui/GlassCard';
import SectionTitle from '../components/ui/SectionTitle';
import NeonButton from '../components/ui/NeonButton';
import Badge from '../components/ui/Badge';

const PricingPage = () => (
  <div className="space-y-8">
    <SectionTitle
      eyebrow="Pricing"
      title="AI Pro Plans"
      description="SaaS-style pricing UI with free and pro capabilities."
    />

    <section className="grid gap-4 md:grid-cols-2">
      <GlassCard className="space-y-4" hover={false}>
        <Badge>Free</Badge>
        <h3 className="font-display text-2xl text-white">Starter</h3>
        <p className="text-sm text-slate-300">Basic chatbot and portfolio browsing.</p>
        <ul className="space-y-2 text-sm text-slate-300">
          <li>Public projects and services</li>
          <li>Basic chatbot answers</li>
          <li>Social hub access</li>
        </ul>
        <NeonButton variant="ghost" className="w-full">
          Current Plan
        </NeonButton>
      </GlassCard>

      <GlassCard className="space-y-4 border-cyan/25" hover={false}>
        <Badge tone="pro">AI Pro</Badge>
        <h3 className="font-display text-2xl text-white">Growth</h3>
        <p className="text-sm text-slate-300">Advanced agent workflows and analytics.</p>
        <ul className="space-y-2 text-sm text-slate-300">
          <li>Advanced chatbot + intent detection</li>
          <li>Proposal generator + resume analysis</li>
          <li>Project recommendations + AI analytics</li>
        </ul>
        <NeonButton className="w-full">Upgrade to Pro</NeonButton>
      </GlassCard>
    </section>
  </div>
);

export default PricingPage;
