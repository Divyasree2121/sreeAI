'use server';

import { generateResponse } from '@/ai/flows/generate-response';
import { summarizeChat } from '@/ai/flows/summarize-chat';
import { generateIcon } from '@/ai/flows/generate-icon';
import type { Message } from '@/lib/types';

const formatHistory = (history: Message[]) => {
  return history
    .map((msg) => `${msg.role}: ${msg.content}`)
    .join('\n');
};

export async function getAiResponse(userInput: string, history: Message[]) {
  try {
    const aiResponse = await generateResponse({
      userInput,
      pastInteractions: formatHistory(history),
    });
    return { success: true, response: aiResponse.response };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate response. Please try again.' };
  }
}

export async function getChatSummary(history: Message[]) {
  if (history.length === 0) {
    return { success: true, summary: "There's nothing to summarize yet." };
  }
  try {
    const result = await summarizeChat({
      chatThread: formatHistory(history),
    });
    return { success: true, summary: result.summary };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to summarize chat. Please try again.' };
  }
}

export async function getIcon() {
  try {
    const result = await generateIcon({
        prompt: 'a minimalist and elegant icon of a woman\'s silhouette with flowing hair',
    });
    console.log('Generated Icon Data URI:', result.dataUri);
    return { success: true, dataUri: result.dataUri };
  } catch (error) {
    console.error('Failed to generate icon, returning placeholder.', error);
    // Return a placeholder if generation fails to prevent app crash
    return { success: true, dataUri: 'https://picsum.photos/128/128' };
  }
}
