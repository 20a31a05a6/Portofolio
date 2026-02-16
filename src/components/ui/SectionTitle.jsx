import { motion } from 'framer-motion';

const SectionTitle = ({ eyebrow, title, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.45 }}
    className="mb-6 space-y-2"
  >
    {eyebrow && <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{eyebrow}</p>}
    <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">{title}</h2>
    {description && <p className="max-w-3xl text-sm text-slate-300">{description}</p>}
  </motion.div>
);

export default SectionTitle;
