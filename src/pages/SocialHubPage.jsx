import GlassCard from '../components/ui/GlassCard';
import SectionTitle from '../components/ui/SectionTitle';
import Badge from '../components/ui/Badge';
import { aiSummary, social } from '../data/portfolio';

const SocialHubPage = () => (
  <div className="space-y-8">
    <SectionTitle
      eyebrow="Social Hub"
      title="YouTube + Instagram Presence"
      description="Showcasing AI tutorials, workflow breakdowns, and behind-the-scenes build content."
    />

    <section className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
      <GlassCard className="space-y-4" hover={false}>
        <h3 className="font-display text-xl text-white">YouTube Highlights</h3>
        <div className="grid gap-3 md:grid-cols-2">
          {social.youtube.map((video) => (
            <div key={video.id} className="space-y-2 rounded-xl border border-white/20 bg-white/12 p-3">
              <div className="aspect-video overflow-hidden rounded-lg">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <p className="text-sm text-white">{video.title}</p>
              <div className="flex flex-wrap gap-2">
                {video.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="space-y-4" hover={false}>
        <h3 className="font-display text-xl text-white">Instagram Reels Preview</h3>
        <div className="grid grid-cols-2 gap-2">
          {social.instagram.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group rounded-xl border border-white/20 bg-white/12 p-3 transition hover:bg-white/18"
            >
              <div className="mb-2 h-24 rounded-lg bg-slate-900" />
              <p className="text-xs text-slate-200 group-hover:text-white">{item.title}</p>
            </a>
          ))}
        </div>
        <div className="rounded-xl border border-cyan/25 bg-cyan/10 p-3">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan">AI Summary</p>
          <p className="mt-2 text-sm text-slate-200">{aiSummary}</p>
        </div>
      </GlassCard>
    </section>
  </div>
);

export default SocialHubPage;
