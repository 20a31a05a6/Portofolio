import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import GlassCard from '../components/ui/GlassCard';
import SectionTitle from '../components/ui/SectionTitle';
import Badge from '../components/ui/Badge';
import NeonButton from '../components/ui/NeonButton';
import Skeleton from '../components/ui/Skeleton';
import { projects } from '../data/portfolio';
import { runAgent } from '../services/agentOrchestrator';

const filters = ['All', 'AI', 'Web', 'SaaS', 'Automation'];

const ProjectsPage = () => {
  const { proEnabled } = useOutletContext();
  const [activeFilter, setActiveFilter] = useState('All');
  const [assistantLoading, setAssistantLoading] = useState(false);
  const [assistantReply, setAssistantReply] = useState(
    'Tell me your business goal and I will suggest the best matching project.',
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter(
      (project) =>
        project.category.toLowerCase() === activeFilter.toLowerCase() ||
        project.tags.some((tag) => tag.toLowerCase() === activeFilter.toLowerCase()),
    );
  }, [activeFilter]);

  const askAssistant = async () => {
    setAssistantLoading(true);
    setAssistantReply('');
    try {
      await runAgent({
        agentId: 'projectRecommendation',
        message: 'Recommend the best project for a startup needing AI automations and dashboard UX.',
        context: { projects },
        pro: proEnabled,
        onToken: (token) => setAssistantReply((prev) => `${prev}${token}`),
      });
    } catch (error) {
      setAssistantReply('Unable to load AI recommendation at this moment.');
      console.error(error);
    } finally {
      setAssistantLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="Projects"
        title="AI-tagged Project Portfolio"
        description="Filter projects by delivery type and use the AI panel for instant recommendations."
      />

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full px-4 py-2 text-sm ${
              activeFilter === filter
                ? 'bg-electric text-slate-950'
                : 'bg-white/12 text-slate-300 hover:bg-white/18'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <section className="grid gap-4 lg:grid-cols-[1fr_330px]">
        <div className="grid gap-4 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <GlassCard key={project.id} className="space-y-3">
              <div className="h-28 rounded-xl bg-white/10" />
              <h3 className="font-display text-lg text-white">{project.name}</h3>
              <p className="text-sm text-slate-300">{project.problem}</p>
              <p className="text-sm text-slate-400">{project.solution}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
              <button className="text-sm text-cyan">Ask AI</button>
            </GlassCard>
          ))}
        </div>

        <GlassCard className="h-fit space-y-3" hover={false}>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg text-white">AI Project Assistant</h3>
            {!proEnabled && <Badge tone="locked">Pro feature</Badge>}
          </div>
          <p className="text-sm text-slate-300">Which project fits your need?</p>
          <div className="min-h-36 rounded-xl border border-white/20 bg-panel/55 p-3 text-sm text-slate-200">
            {assistantLoading && !assistantReply ? <Skeleton className="h-24 w-full" /> : assistantReply}
          </div>
          <NeonButton onClick={askAssistant} className="w-full">
            Generate Recommendation
          </NeonButton>
        </GlassCard>
      </section>
    </div>
  );
};

export default ProjectsPage;
