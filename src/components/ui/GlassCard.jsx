import { motion } from 'framer-motion';
import clsx from 'clsx';

const GlassCard = ({ children, className = '', hover = true }) => {
  const Wrapper = hover ? motion.div : 'div';
  const motionProps = hover
    ? {
        whileHover: { y: -6, scale: 1.015 },
        transition: { duration: 0.24, ease: 'easeOut' },
      }
    : {};

  return (
    <Wrapper
      {...motionProps}
      className={clsx(
        'glass neon-ring rounded-3xl p-5 shadow-glow transition-all duration-300',
        className,
      )}
    >
      {children}
    </Wrapper>
  );
};

export default GlassCard;
