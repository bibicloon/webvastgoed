export const DEMO_DOMAIN = 'uwbedrijf.nl';
export const LINE_COUNT = 8;

const STEP_BOUNDARIES = [0.3, 0.52, 0.74];

/**
 * Clamp a numeric value cleanly into [0, 1].
 */
export function clamp01(value) {
  if (Number.isNaN(value) || value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Compute normalized [0, 1] progress for a sub-window [start, end] inside [0, 1].
 */
export function windowProgress(p, start, end) {
  if (end <= start) return p >= end ? 1 : 0;
  return clamp01((p - start) / (end - start));
}

/**
 * Exponential ease-out curve for crisp architectural deceleration.
 */
export function easeOutCubic(t) {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

/**
 * Map a section bounding rect top/height and viewport height into [0, 1] scroll progress.
 * Returns 1 when section height is <= viewport height to guard against division by zero.
 */
export function progressFromRect(top, height, viewportH) {
  const scrollable = height - viewportH;
  if (scrollable <= 0) return 1;
  return clamp01(-top / scrollable);
}

/**
 * Pure scroll timeline state derived strictly from progress p in [0, 1].
 */
export function getStageState(rawP, { isDesktop = true } = {}) {
  const p = clamp01(rawP);

  const gridOpacity = windowProgress(p, 0, 0.08);
  const lineDraw = Array.from({ length: LINE_COUNT }, (_, index) => {
    const start = 0.05 + index * 0.02;
    return windowProgress(p, start, start + 0.09);
  });

  const fillLinear = windowProgress(p, 0.3, 0.52);
  const lineOpacity = 1 - 0.8 * fillLinear;
  const fill = easeOutCubic(fillLinear);

  const mobileWindow = windowProgress(p, 0.52, 0.74);
  const mobile = isDesktop ? easeOutCubic(mobileWindow) : 0;

  const tapSine = !isDesktop ? Math.sin(mobileWindow * Math.PI) : 0;
  const tapHighlight = tapSine < 1e-12 ? 0 : tapSine;

  const typedChars = Math.round(windowProgress(p, 0.74, 0.86) * DEMO_DOMAIN.length);
  const liveDot = easeOutCubic(windowProgress(p, 0.84, 0.88));
  const sweep = windowProgress(p, 0.86, 0.92);
  const cta = easeOutCubic(windowProgress(p, 0.88, 0.96));

  let activeStep = 3;
  if (p < STEP_BOUNDARIES[0]) activeStep = 0;
  else if (p < STEP_BOUNDARIES[1]) activeStep = 1;
  else if (p < STEP_BOUNDARIES[2]) activeStep = 2;

  return {
    gridOpacity,
    lineDraw,
    lineOpacity,
    fill,
    mobile,
    tapHighlight,
    typedChars,
    liveDot,
    sweep,
    cta,
    activeStep,
  };
}
