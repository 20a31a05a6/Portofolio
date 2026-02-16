import { Link } from 'react-router-dom';
import GlassCard from '../components/ui/GlassCard';
import NeonButton from '../components/ui/NeonButton';

const NotFoundPage = () => (
  <div className="grid min-h-[60vh] place-items-center">
    <GlassCard className="max-w-md space-y-3 text-center" hover={false}>
      <p className="text-xs uppercase tracking-[0.2em] text-cyan">404</p>
      <h1 className="font-display text-3xl text-white">Page not found</h1>
      <p className="text-sm text-slate-300">The route does not exist in this portal.</p>
      <Link to="/">
        <NeonButton className="w-full">Go Home</NeonButton>
      </Link>
    </GlassCard>
  </div>
);

export default NotFoundPage;
