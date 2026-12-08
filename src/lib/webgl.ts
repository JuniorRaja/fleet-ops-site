let cached: boolean | undefined;

/** True when this browser can give us a WebGL context at all. Checked once, then remembered. */
export function hasWebGL() {
  if (cached !== undefined) return cached;
  try {
    const c = document.createElement("canvas");
    const gl = window.WebGLRenderingContext ? c.getContext("webgl2") || c.getContext("webgl") : null;
    cached = !!gl;
    // Free the test context now instead of waiting for garbage collection.
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    cached = false;
  }
  return cached;
}
