export type CheckId = 'hook' | 'colon' | 'sentences' | 'notI' | 'number' | 'heresHow' | 'emDash' | 'tags' | 'never';

export type VoiceCheck = {
  id: CheckId;
  label: string;
  ok: boolean;
  advisory?: boolean;
  value: string;
  detail: string;
};

export const DEFAULT_SENTENCE_TARGET: number;
export const HOOK_MAX_WORDS: number;
export const SENTENCE_MAX_WORDS: number;

export function lines(text: string): string[];
export function firstLine(text: string): string;
export function sentences(text: string): string[];
export function wordsPerSentence(text: string): {average: number; longest: number; count: number};
export function colonBeforeList(text: string): boolean | null;
export function checkPost(
  text: string,
  opts?: {never?: string[]; sentenceTarget?: number; tagsRequired?: boolean},
): VoiceCheck[];
