import { systemPrompts } from './prompts';

export const agentRegistry = {
  chatbotAssistant: {
    id: 'chatbotAssistant',
    name: 'Portfolio AI Assistant',
    description: 'Handles profile, skills, AI services, and hiring Q&A.',
    systemPrompt: systemPrompts.chatbotAssistant,
    proOnly: false,
  },
  portfolioExplainer: {
    id: 'portfolioExplainer',
    name: 'Portfolio Explainer Agent',
    description: 'Explains profile, expertise, and value proposition.',
    systemPrompt: systemPrompts.portfolioExplainer,
    proOnly: false,
  },
  projectRecommendation: {
    id: 'projectRecommendation',
    name: 'Project Recommendation Agent',
    description: 'Matches client goals to projects and capabilities.',
    systemPrompt: systemPrompts.projectRecommendation,
    proOnly: true,
  },
  clientQualification: {
    id: 'clientQualification',
    name: 'Client Qualification Agent',
    description: 'Scores lead quality using budget, timeline, and scope.',
    systemPrompt: systemPrompts.clientQualification,
    proOnly: true,
  },
  resumeAnalyzer: {
    id: 'resumeAnalyzer',
    name: 'Resume/Skill Analyzer Agent',
    description: 'Analyzes resume or skill profile and returns action plan.',
    systemPrompt: systemPrompts.resumeAnalyzer,
    proOnly: true,
  },
};

export const agentList = Object.values(agentRegistry);
