import { error } from '../lib/output.js';

export async function appSampleCommand(appId: string): Promise<void> {
  // For now, print a sample input based on the skill ID
  const samples: Record<string, Record<string, unknown>> = {
    'ai-video-generation': {
      prompt: 'A timelapse of a flower blooming in a garden, soft natural light',
      model: 'google/veo-3-1-fast',
      duration: 4,
      aspect_ratio: '16:9',
    },
  };

  const sample = samples[appId];
  if (!sample) {
    error(`No sample available for "${appId}".`);
    process.exit(1);
  }

  console.log(JSON.stringify(sample, null, 2));
}
