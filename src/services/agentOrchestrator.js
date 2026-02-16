import { agentRegistry } from '../ai/agents';
import { streamAgentResponse } from './aiClient';

export const runAgent = async ({ agentId, message, context, pro, onToken }) => {
  const agent = agentRegistry[agentId] || agentRegistry.portfolioExplainer;
  return streamAgentResponse({
    agent,
    message,
    context,
    pro,
    onToken,
  });
};
