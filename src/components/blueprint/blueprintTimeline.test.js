import { describe, it, expect } from 'vitest';
import {
  DEMO_DOMAIN,
  LINE_COUNT,
  clamp01,
  windowProgress,
  easeOutCubic,
  progressFromRect,
  getStageState,
} from './blueprintTimeline';

describe('blueprintTimeline primitives', () => {
  it('clamps out-of-range values to [0, 1]', () => {
    expect(clamp01(-0.5)).toBe(0);
    expect(clamp01(0)).toBe(0);
    expect(clamp01(0.42)).toBe(0.42);
    expect(clamp01(1)).toBe(1);
    expect(clamp01(1.7)).toBe(1);
    expect(clamp01(Number.NaN)).toBe(0);
  });

  it('computes local window progress and handles degenerate ranges', () => {
    expect(windowProgress(0.04, 0, 0.08)).toBeCloseTo(0.5, 6);
    expect(windowProgress(-0.1, 0, 0.08)).toBe(0);
    expect(windowProgress(0.2, 0, 0.08)).toBe(1);
    expect(windowProgress(0.5, 0.5, 0.5)).toBe(1);
    expect(windowProgress(0.4, 0.5, 0.5)).toBe(0);
  });

  it('applies easeOutCubic cleanly at endpoints and midpoint', () => {
    expect(easeOutCubic(0)).toBe(0);
    expect(easeOutCubic(1)).toBe(1);
    expect(easeOutCubic(0.5)).toBeCloseTo(0.875, 6);
  });

  it('computes section progress from DOMRect bounds with zero-division guard', () => {
    expect(progressFromRect(100, 3000, 900)).toBe(0);
    expect(progressFromRect(-2100, 3000, 900)).toBe(1);
    expect(progressFromRect(-1050, 3000, 900)).toBeCloseTo(0.5, 6);
    expect(progressFromRect(0, 800, 900)).toBe(1);
    expect(progressFromRect(-50, 900, 900)).toBe(1);
  });
});

describe('getStageState', () => {
  it('returns initial state at p = 0', () => {
    const state = getStageState(0, { isDesktop: true });
    expect(state.gridOpacity).toBe(0);
    expect(state.lineDraw).toHaveLength(LINE_COUNT);
    expect(state.lineDraw.every((v) => v === 0)).toBe(true);
    expect(state.lineOpacity).toBe(1);
    expect(state.fill).toBe(0);
    expect(state.mobile).toBe(0);
    expect(state.tapHighlight).toBe(0);
    expect(state.typedChars).toBe(0);
    expect(state.liveDot).toBe(0);
    expect(state.sweep).toBe(0);
    expect(state.cta).toBe(0);
    expect(state.activeStep).toBe(0);
  });

  it('returns final state at p = 1', () => {
    const state = getStageState(1, { isDesktop: true });
    expect(state.gridOpacity).toBe(1);
    expect(state.lineDraw).toHaveLength(LINE_COUNT);
    expect(state.lineDraw.every((v) => v === 1)).toBe(true);
    expect(state.lineOpacity).toBeCloseTo(0.2, 6);
    expect(state.fill).toBe(1);
    expect(state.mobile).toBe(1);
    expect(state.tapHighlight).toBe(0);
    expect(state.typedChars).toBe(DEMO_DOMAIN.length);
    expect(state.typedChars).toBe(12);
    expect(state.liveDot).toBe(1);
    expect(state.sweep).toBe(1);
    expect(state.cta).toBe(1);
    expect(state.activeStep).toBe(3);
  });

  it('switches activeStep accurately on phase boundaries', () => {
    expect(getStageState(0.2999).activeStep).toBe(0);
    expect(getStageState(0.3).activeStep).toBe(1);
    expect(getStageState(0.5199).activeStep).toBe(1);
    expect(getStageState(0.52).activeStep).toBe(2);
    expect(getStageState(0.7399).activeStep).toBe(2);
    expect(getStageState(0.74).activeStep).toBe(3);
  });

  it('remains monotonic across 200 steps from 0 to 1 on desktop', () => {
    let prev = getStageState(0, { isDesktop: true });
    for (let i = 1; i <= 200; i += 1) {
      const curr = getStageState(i / 200, { isDesktop: true });
      expect(curr.gridOpacity).toBeGreaterThanOrEqual(prev.gridOpacity);
      for (let k = 0; k < LINE_COUNT; k += 1) {
        expect(curr.lineDraw[k]).toBeGreaterThanOrEqual(prev.lineDraw[k]);
      }
      expect(curr.lineOpacity).toBeLessThanOrEqual(prev.lineOpacity);
      expect(curr.fill).toBeGreaterThanOrEqual(prev.fill);
      expect(curr.mobile).toBeGreaterThanOrEqual(prev.mobile);
      expect(curr.typedChars).toBeGreaterThanOrEqual(prev.typedChars);
      expect(curr.liveDot).toBeGreaterThanOrEqual(prev.liveDot);
      expect(curr.sweep).toBeGreaterThanOrEqual(prev.sweep);
      expect(curr.cta).toBeGreaterThanOrEqual(prev.cta);
      expect(curr.activeStep).toBeGreaterThanOrEqual(prev.activeStep);
      prev = curr;
    }
  });

  it('keeps mobile morph at 0 and drives tapHighlight sinusoidally when isDesktop is false', () => {
    for (let i = 0; i <= 100; i += 1) {
      const state = getStageState(i / 100, { isDesktop: false });
      expect(state.mobile).toBe(0);
    }
    expect(getStageState(0.4, { isDesktop: false }).tapHighlight).toBe(0);
    expect(getStageState(0.52, { isDesktop: false }).tapHighlight).toBe(0);
    expect(getStageState(0.63, { isDesktop: false }).tapHighlight).toBeCloseTo(1, 5);
    expect(getStageState(0.74, { isDesktop: false }).tapHighlight).toBe(0);
    expect(getStageState(0.9, { isDesktop: false }).tapHighlight).toBe(0);
  });

  it('clamps out-of-range progress consistently in getStageState', () => {
    expect(getStageState(-0.5, { isDesktop: true })).toEqual(
      getStageState(0, { isDesktop: true })
    );
    expect(getStageState(1.7, { isDesktop: true })).toEqual(
      getStageState(1, { isDesktop: true })
    );
  });
});
