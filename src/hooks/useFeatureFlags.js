import { useMemo, useState } from 'react';

const envPro = String(import.meta.env.VITE_ENABLE_PRO || 'true') === 'true';

export const useFeatureFlags = () => {
  const [proEnabled, setProEnabled] = useState(envPro);

  const flags = useMemo(
    () => ({
      advancedChatbotResponses: proEnabled,
      personalizedProjectRecommendations: proEnabled,
      aiGeneratedProposals: proEnabled,
      aiResumeAnalysis: proEnabled,
      clientIntentDetection: proEnabled,
    }),
    [proEnabled],
  );

  return {
    proEnabled,
    setProEnabled,
    flags,
  };
};
