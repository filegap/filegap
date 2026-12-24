declare global {
  interface Window {
    sa_event?: (name: string) => void;
  }
}

const scriptUrl = 'https://scripts.simpleanalyticscdn.com/latest.js';

const tools = [
  'merge', 'split', 'extract', 'reorder', 'optimize', 'compress', 'images',
  'extract_images', 'workflow',
] as const;
const actions = ['started', 'completed', 'failed', 'download_requested'] as const;
const otherEvents = [
  'selection_made',
  'download_cli_clicked',
  'download_app_clicked',
  'homebrew_command_copied',
  'github_release_clicked',
  'support_lynko_click',
  'support_click',
] as const;

export type ToolName = typeof tools[number];
type ToolEventAction = typeof actions[number];
type EventName = typeof otherEvents[number] | `${ToolName}_${ToolEventAction}`;

const allowedEvents = new Set<string>([
  ...otherEvents,
  ...tools.flatMap((tool) => actions.map((action) => `${tool}_${action}`)),
]);

function analyticsEnabled(): boolean {
  if (typeof window === 'undefined' || window.navigator.onLine === false) return false;

  const browser = window as Window & { doNotTrack?: string };
  const nav = window.navigator as Navigator & { msDoNotTrack?: string; globalPrivacyControl?: boolean };
  if (nav.globalPrivacyControl === true) return false;
  return ![nav.doNotTrack, browser.doNotTrack, nav.msDoNotTrack].some(
    (value) => value === '1' || value === 'yes'
  );
}

export function loadAnalytics(): void {
  if (!analyticsEnabled() || document.querySelector(`script[src="${scriptUrl}"]`)) return;

  const script = document.createElement('script');
  script.async = true;
  script.dataset.ignoreMetrics =
    'referrer,utm,country,session,timeonpage,scrolled,useragent,screensize,viewportsize,language,querykeys';
  script.src = scriptUrl;
  document.head.appendChild(script);
}

export function trackEvent(name: EventName): void {
  if (!allowedEvents.has(name) || !analyticsEnabled()) return;

  try {
    window.sa_event?.(name);
  } catch {
    // Drop unavailable events. Analytics must never interrupt a local operation.
  }
}

export function trackToolEvent(action: ToolEventAction, tool: ToolName): void {
  trackEvent(`${tool}_${action}`);
}
