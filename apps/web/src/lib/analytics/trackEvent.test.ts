import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadAnalytics, trackEvent, trackToolEvent } from './trackEvent';

describe('web analytics', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    delete window.sa_event;
    document.querySelector('script[src*="simpleanalyticscdn"]')?.remove();
  });

  it('accepts only known names and never forwards extra arguments', () => {
    const send = vi.fn();
    window.sa_event = send;
    // @ts-expect-error Reject unknown names from untyped callers at runtime too.
    trackEvent('unknown');
    // @ts-expect-error Old call sites must not be able to attach metadata.
    trackEvent('merge_started', { files_count: 2 });
    trackToolEvent('completed', 'merge');
    trackEvent('download_cli_clicked');
    expect(send.mock.calls).toEqual([['merge_started'], ['merge_completed'], ['download_cli_clicked']]);
  });

  it.each(['1', 'yes'])('skips both script and events for DNT %s', (doNotTrack) => {
    vi.stubGlobal('navigator', { doNotTrack, onLine: true });
    window.sa_event = vi.fn();
    loadAnalytics();
    trackToolEvent('started', 'split');
    expect(document.querySelector('script[src*="simpleanalyticscdn"]')).toBeNull();
    expect(window.sa_event).not.toHaveBeenCalled();
  });

  it.each([
    { msDoNotTrack: '1' },
    { globalPrivacyControl: true, doNotTrack: '0' },
  ])('skips loading and sending for %o', (signal) => {
    vi.stubGlobal('navigator', { ...signal, onLine: true });
    window.sa_event = vi.fn();
    loadAnalytics();
    trackEvent('merge_started');
    expect(document.querySelector('script[src*="simpleanalyticscdn"]')).toBeNull();
    expect(window.sa_event).not.toHaveBeenCalled();
  });

  it('respects window.doNotTrack', () => {
    vi.stubGlobal('doNotTrack', '1');
    window.sa_event = vi.fn();
    loadAnalytics();
    trackEvent('merge_started');
    expect(document.querySelector('script[src*="simpleanalyticscdn"]')).toBeNull();
    expect(window.sa_event).not.toHaveBeenCalled();
  });

  it('loads only once and rechecks GPC before dispatch', () => {
    vi.stubGlobal('navigator', { globalPrivacyControl: false, onLine: true });
    loadAnalytics();
    loadAnalytics();
    expect(document.querySelectorAll('script[src*="simpleanalyticscdn"]')).toHaveLength(1);
    window.sa_event = vi.fn();
    vi.stubGlobal('navigator', { globalPrivacyControl: true, onLine: true });
    trackEvent('merge_started');
    expect(window.sa_event).not.toHaveBeenCalled();
  });

  it('drops offline events without replay', () => {
    window.sa_event = vi.fn();
    vi.stubGlobal('navigator', { onLine: false });
    loadAnalytics();
    trackToolEvent('started', 'workflow');
    expect(document.querySelector('script[src*="simpleanalyticscdn"]')).toBeNull();
    vi.unstubAllGlobals();
    trackToolEvent('completed', 'workflow');
    expect(window.sa_event).toHaveBeenCalledTimes(1);
    expect(window.sa_event).toHaveBeenCalledWith('workflow_completed');
  });

  it('tolerates missing and throwing providers', () => {
    trackToolEvent('started', 'extract_images');
    window.sa_event = () => { throw new Error('unavailable'); };
    expect(() => trackToolEvent('failed', 'extract_images')).not.toThrow();
  });

  it('disables automatic engagement metrics', () => {
    loadAnalytics();
    const script = document.querySelector<HTMLScriptElement>('script[src*="simpleanalyticscdn"]');
    expect(script?.dataset.ignoreMetrics).toContain('timeonpage,scrolled');
    expect(script?.dataset.collectDnt).toBeUndefined();
  });
});
