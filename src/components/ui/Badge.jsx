import clsx from 'clsx';

const Badge = ({ children, tone = 'default', className = '' }) => (
  <span
    className={clsx(
      'inline-flex items-center rounded-full border border-white/25 px-3 py-1 text-xs font-semibold',
      tone === 'default' && 'bg-white/14 text-slate-100',
      tone === 'pro' && 'border-electric/40 bg-electric/15 text-electric shadow-[0_0_12px_rgba(99,102,241,0.25)]',
      tone === 'locked' && 'border-amber-200/35 bg-amber-300/25 text-amber-100',
      className,
    )}
  >
    {children}
  </span>
);

export default Badge;
