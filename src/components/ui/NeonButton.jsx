import clsx from 'clsx';

const NeonButton = ({ children, className = '', variant = 'primary', ...props }) => (
  <button
    className={clsx(
      'rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-70',
      variant === 'primary' &&
        'bg-electric text-slate-950 shadow-[0_14px_32px_rgba(0,0,0,0.25)] hover:bg-electric/90',
      variant === 'ghost' &&
        'glass border border-white/25 bg-white/12 text-slate-100 hover:border-electric/45 hover:bg-white/20',
      variant === 'danger' && 'bg-rose-500/85 text-white hover:bg-rose-500',
      className,
    )}
    {...props}
  >
    {children}
  </button>
);

export default NeonButton;
