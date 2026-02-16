import { useMemo, useState } from 'react';
import { runAgent } from '../services/agentOrchestrator';
import { portfolioContext } from '../data/portfolio';

const starterMessages = [
  {
    id: 'intro',
    role: 'assistant',
    content:
      'Hi, I am Durga Prasad’s AI assistant. Ask about profile, skills, AI tools usage, projects, services, or hiring plan.',
  },
];

export const useChatbot = ({ proEnabled = false }) => {
  const [messages, setMessages] = useState(starterMessages);
  const [loading, setLoading] = useState(false);
  const [activeAgent, setActiveAgent] = useState('chatbotAssistant');

  const sendMessage = async (text) => {
    const userMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: text,
    };

    const assistantId = crypto.randomUUID();
    setMessages((prev) => [
      ...prev,
      userMessage,
      { id: assistantId, role: 'assistant', content: '' },
    ]);

    setLoading(true);
    try {
      await runAgent({
        agentId: activeAgent,
        message: text,
        context: portfolioContext,
        pro: proEnabled,
        onToken: (token) => {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantId ? { ...msg, content: `${msg.content}${token}` } : msg,
            ),
          );
        },
      });
    } catch (error) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantId
            ? {
                ...msg,
                content:
                  'I could not reach the AI backend. Configure VITE_AI_API_URL or keep VITE_AI_MODE=mock.',
              }
            : msg,
        ),
      );
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const quickActions = useMemo(
    () => [
      'Give me a quick profile summary',
      'What are your strongest technical skills?',
      'How do you use AI tools in client projects?',
      'Summarize your AI freelancing services',
      'What AI stack would you use for a startup MVP?',
      'How do you estimate pricing and timeline?',
    ],
    [],
  );

  return {
    messages,
    loading,
    activeAgent,
    setActiveAgent,
    sendMessage,
    quickActions,
  };
};
