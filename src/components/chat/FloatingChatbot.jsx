import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, SendHorizontal, Sparkles, X } from 'lucide-react';
import { useChatbot } from '../../hooks/useChatbot';
import ChatMessage from './ChatMessage';
import NeonButton from '../ui/NeonButton';

const FloatingChatbot = ({ proEnabled }) => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const { messages, loading, quickActions, sendMessage } = useChatbot({
    proEnabled,
  });

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener('open-ai-chat', handler);
    return () => window.removeEventListener('open-ai-chat', handler);
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    setInput('');
    await sendMessage(trimmed);
  };

  const onQuickAction = async (action) => {
    if (loading) return;
    setInput('');
    await sendMessage(action);
  };

  return (
    <>
      <motion.button
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
        onClick={() => setOpen((prev) => !prev)}
      className="fixed bottom-6 right-4 z-50 rounded-full bg-electric p-4 text-slate-950 shadow-[0_14px_40px_rgba(0,0,0,0.4)]"
      >
        <Bot className="h-5 w-5" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="glass fixed bottom-24 right-4 z-50 w-[calc(100vw-2rem)] max-w-md rounded-3xl border border-white/25 p-3"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="inline-flex items-center gap-2">
                <div className="rounded-xl bg-electric/20 p-2 text-slate-950">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-white">Portfolio AI Assistant</h3>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full border border-white/20 p-1 text-slate-300 transition hover:border-electric/45 hover:text-white"
                aria-label="Close chatbot"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mb-2 h-52 space-y-2 overflow-y-auto rounded-2xl border border-white/20 bg-panel/55 p-3">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
            </div>

            <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-slate-400">Suggested Questions</p>
            <div className="mb-3 flex flex-wrap gap-2">
              {quickActions.map((action) => (
                <button
                  key={action}
                  onClick={() => onQuickAction(action)}
                  className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs text-slate-300 transition hover:border-cyan/45 hover:bg-white/15 hover:text-white"
                >
                  {action}
                </button>
              ))}
            </div>

            <form onSubmit={onSubmit} className="space-y-2">
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                rows={3}
                placeholder="Ask anything about profile, skills, AI services, project fit, or hiring..."
                className="w-full resize-none rounded-2xl border border-white/25 bg-panel/75 px-3 py-2 text-sm outline-none ring-electric/45 transition focus:ring"
              />
              <NeonButton className="inline-flex w-full items-center justify-center gap-2" type="submit" disabled={loading}>
                <SendHorizontal className="h-4 w-4" />
                {loading ? 'Streaming response...' : 'Send to AI'}
              </NeonButton>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingChatbot;
