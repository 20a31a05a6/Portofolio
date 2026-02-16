const AI_MODE = import.meta.env.VITE_AI_MODE || 'mock';
const AI_API_URL = import.meta.env.VITE_AI_API_URL || '';
const MODEL = import.meta.env.VITE_OPENAI_MODEL || 'gpt-4o-mini';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const streamText = async (text, onToken, delay = 16) => {
  const chunks = text.match(/\S+\s*/g) || [text];
  for (const chunk of chunks) {
    onToken(chunk);
    await wait(delay);
  }
};

const normalize = (value = '') => value.toLowerCase().replace(/[^\w\s-]/g, ' ').replace(/\s+/g, ' ').trim();

const detectIntent = (message = '') => {
  const text = normalize(message);

  if (!text) return 'fallback';
  if (/(hi|hello|hey|start|help)/.test(text)) return 'greeting';
  if (/(profile|about you|who are you|background|experience summary|intro)/.test(text)) return 'profile';
  if (/(skill|tech stack|strongest|expertise|what can you build)/.test(text)) return 'skills';
  if (/(ai tool|tools usage|use ai|ai usage|automation|prompt)/.test(text)) return 'ai_tools';
  if (/(service|offer|freelancing|what do you provide|summarize)/.test(text)) return 'services';
  if (/(best project|ai saas|startup project|project for startup)/.test(text)) return 'best_project';
  if (/(hire|4 week|4-week|sprint|engage|work with you)/.test(text)) return 'hire_sprint';
  if (/(ai stack|mvp stack|startup mvp|architecture)/.test(text)) return 'ai_stack';
  if (/(pricing|cost|estimate|timeline|budget)/.test(text)) return 'pricing_timeline';
  if (/(what can i ask|question ideas|more questions|extra questions)/.test(text)) return 'question_ideas';
  return 'fallback';
};

const topSkills = (context) =>
  [...(context?.skills || [])]
    .sort((a, b) => b.level - a.level)
    .slice(0, 5)
    .map((skill) => `${skill.name} (${skill.level}%)`);

const formatCurrency = (price) => price?.replace(/^From\s*/, '') || '';

const buildProfileReply = (context) => {
  const profile = context?.profile;
  if (!profile) return 'I do not have profile data loaded right now.';

  return [
    `Profile summary:`,
    `- ${profile.name} is a ${profile.role}.`,
    `- Location: ${profile.location}.`,
    `- Experience: ${profile.yearsExperience}+ years with ${profile.projectsCompleted}+ completed projects.`,
    `- Focus: ${profile.bio}`,
  ].join('\n');
};

const buildSkillsReply = (context) => {
  const strongest = topSkills(context);
  if (!strongest.length) return 'I do not have enough skill data right now.';

  return [
    `Top technical strengths:`,
    ...strongest.map((item) => `- ${item}`),
    `- Core delivery: React, Laravel, Node.js, Flutter, Firebase, and production APIs.`,
  ].join('\n');
};

const buildAiToolsReply = (context) => {
  const aiProject = context?.projects?.find((project) => project.category === 'AI');
  const toolsFromProjects = new Set(
    (context?.projects || [])
      .flatMap((project) => project.tags || [])
      .filter((tag) => /(ai|rekognition|automation|firebase|api)/i.test(tag)),
  );
  const tools = [...toolsFromProjects];
  const toolsLine = tools.length ? tools.join(', ') : 'AI integrations, automation workflows, and API orchestration';

  return [
    `AI tools usage in delivery:`,
    `- Uses ${context?.profile?.aiToolsUsed || 'multiple'} AI and automation tools across projects.`,
    `- Typical usage: requirement analysis, workflow automation, project recommendations, and proposal drafting.`,
    aiProject ? `- Real project example: ${aiProject.name} (${aiProject.summary})` : `- Real project example: AI-enabled delivery workflows and automation integrations.`,
    `- Tooling references from portfolio: ${toolsLine}.`,
  ].join('\n');
};

const buildServicesReply = (context) => {
  const services = context?.services || [];
  if (!services.length) return 'Services data is currently unavailable.';

  return [
    `AI freelancing services summary:`,
    ...services.map((service) => `- ${service.title}: ${service.description} (${formatCurrency(service.price)})`),
    `- Engagement style: practical scope-first delivery with clear milestones.`,
  ].join('\n');
};

const buildBestProjectReply = (context) => {
  const saasProject =
    context?.projects?.find((project) => project.category.toLowerCase() === 'saas') || context?.projects?.[0];

  if (!saasProject) return 'I could not find project data to recommend from.';

  const alternative = context?.projects?.find(
    (project) => project.id !== saasProject.id && project.category.toLowerCase() === 'ai',
  );

  return [
    `Best project fit for an AI SaaS startup: ${saasProject.name}.`,
    `Why this fits: ${saasProject.problem} ${saasProject.solution}`,
    alternative
      ? `Strong alternative: ${alternative.name} if your product is surveillance/real-time detection focused.`
      : `This is the best portfolio match for productized SaaS delivery patterns.`,
  ].join('\n');
};

const buildHireSprintReply = (context) => {
  const profile = context?.profile;
  const linkedIn = context?.social?.links?.linkedin;
  if (!profile) return 'Please share your scope and I can provide a 4-week sprint plan.';

  return [
    `How to hire for a 4-week sprint:`,
    `- Step 1 (Day 1-2): Share scope, goals, and constraints over email (${profile.email}) or LinkedIn (${linkedIn}).`,
    `- Step 2 (Day 3-4): Receive a sprint proposal with architecture, milestones, and pricing.`,
    `- Step 3 (Week 1-3): Rapid implementation with weekly demos and progress checkpoints.`,
    `- Step 4 (Week 4): QA, deployment, handover notes, and next-sprint roadmap.`,
    `- Contact: ${profile.email} | ${profile.phone}.`,
  ].join('\n');
};

const buildAiStackReply = (context) => {
  const stack = context?.techStack;
  if (!stack) return 'I can suggest an AI stack once your product scope is clear.';

  return [
    `Recommended AI startup MVP stack from this portfolio:`,
    `- Frontend: ${(stack.frontend || []).slice(0, 4).join(', ')}.`,
    `- Backend: ${(stack.backend || []).slice(0, 4).join(', ')}.`,
    `- Mobile (optional): ${(stack.mobile || []).slice(0, 3).join(', ')}.`,
    `- Data/Auth: ${(stack.databases || []).slice(0, 2).join(', ')}, ${(stack.mobile || [])[1] || 'Firebase Auth'}.`,
    `- Add AI workflows through API integrations and automation pipelines.`,
  ].join('\n');
};

const buildPricingTimelineReply = (context) => {
  const services = context?.services || [];
  const minPrice = services
    .map((service) => Number((service.price || '').replace(/[^\d]/g, '')))
    .filter(Number.isFinite)
    .sort((a, b) => a - b)[0];

  return [
    `Pricing and timeline approach:`,
    `- Pricing is scope-based; portfolio services start around $${minPrice || 700}.`,
    `- Typical 4-week sprint covers discovery, implementation, and deployment handoff.`,
    `- Final quote depends on feature depth, integrations, and AI workflow complexity.`,
    `- For accurate estimate, share must-have features, deadline, and budget range.`,
  ].join('\n');
};

const buildQuestionIdeasReply = () =>
  [
    `You can ask:`,
    `- What is your profile and strongest experience area?`,
    `- Which skills are most relevant for my startup use case?`,
    `- How do you use AI tools in real client projects?`,
    `- Which portfolio project is closest to my product idea?`,
    `- What delivery plan do you follow in a 4-week sprint?`,
    `- What budget range should I expect for MVP scope?`,
  ].join('\n');

const buildFallbackReply = (context) => {
  const name = context?.profile?.name || 'the developer';
  return [
    `I can help with profile, skills, AI tools usage, project matching, services, and hiring steps for ${name}.`,
    `Try one of these:`,
    `- Summarize your AI freelancing services`,
    `- Which project is best for an AI SaaS startup?`,
    `- How can I hire you for a 4-week sprint?`,
  ].join('\n');
};

const buildMockResponse = ({ agent, message, context, pro }) => {
  const intent = detectIntent(message);
  let reply;

  switch (intent) {
    case 'greeting':
      reply = 'Hi. Ask about profile, skills, AI tools usage, services, project fit, or hiring.';
      break;
    case 'profile':
      reply = buildProfileReply(context);
      break;
    case 'skills':
      reply = buildSkillsReply(context);
      break;
    case 'ai_tools':
      reply = buildAiToolsReply(context);
      break;
    case 'services':
      reply = buildServicesReply(context);
      break;
    case 'best_project':
      reply = buildBestProjectReply(context);
      break;
    case 'hire_sprint':
      reply = buildHireSprintReply(context);
      break;
    case 'ai_stack':
      reply = buildAiStackReply(context);
      break;
    case 'pricing_timeline':
      reply = buildPricingTimelineReply(context);
      break;
    case 'question_ideas':
      reply = buildQuestionIdeasReply();
      break;
    default:
      reply = buildFallbackReply(context);
      break;
  }

  if (!pro && /(best_project|pricing_timeline|ai_stack|services|hire_sprint)/.test(intent)) {
    reply += '\n\nTip: Enable AI Pro preview for deeper proposal-style recommendations.';
  }

  if (agent?.id === 'clientQualification') {
    reply +=
      '\n\nClient qualification questions:\n- Budget range?\n- Target launch date?\n- MVP must-have features?\n- Existing stack or greenfield?';
  }

  return reply;
};

export const streamAgentResponse = async ({ agent, message, context, pro, onToken }) => {
  if (AI_MODE === 'api' && AI_API_URL) {
    const response = await fetch(`${AI_API_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL,
        agent,
        message,
        context,
        pro,
      }),
    });

    if (!response.ok) {
      throw new Error('AI service request failed.');
    }

    const data = await response.json();
    const text = data?.output || 'No response from AI service.';
    await streamText(text, onToken, 22);
    return text;
  }

  const mock = buildMockResponse({ agent, message, context, pro });
  await streamText(mock, onToken, 15);
  return mock;
};
