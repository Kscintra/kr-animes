// Support prompt configuration (disabled for KR animes).
export const PATREON_URL = '';
export const SUPPORT_FUNDING_COPY = '';
export const USDT_BSC_ADDRESS = '';
export const USDT_BSC_NETWORK = '';

export const SUPPORT_PROMPT_ACTIVE_MS = 30 * 60 * 1000;
export const SUPPORT_PROMPT_DISMISS_MS = 7 * 24 * 60 * 60 * 1000;
export const SUPPORT_PROMPT_DISMISS_KEY = 'aniraku.support.dismissed-until';

export function isSupportPromptExcluded(pathname: string): boolean {
  return String(pathname || '').startsWith('/watch/');
}

export function supportDismissedUntil(now: number = Date.now()): number {
  return now + SUPPORT_PROMPT_DISMISS_MS;
}

export function isSupportPromptDismissed(
  storage: Pick<Storage, 'getItem'> | null | undefined,
  now: number = Date.now()
): boolean {
  return Number(storage?.getItem(SUPPORT_PROMPT_DISMISS_KEY) || 0) > now;
}

export function dismissSupportPrompt(
  storage: Pick<Storage, 'getItem' | 'setItem'> | null | undefined,
  now: number = Date.now()
): number {
  const until = supportDismissedUntil(now);
  storage?.setItem(SUPPORT_PROMPT_DISMISS_KEY, String(until));
  return until;
}

export function shouldShowSupportPrompt(): boolean {
  return false;
}
