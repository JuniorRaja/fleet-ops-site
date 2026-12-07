import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { CueName, UISFXBinding } from "uisfx";

interface SoundState {
  enabled: boolean;
  setEnabled: (enabled: boolean) => Promise<void>;
  play: (cue: CueName) => void;
}

const SoundContext = createContext<SoundState | null>(null);

export function SoundProvider({ children }: { children: ReactNode }) {
  const binding = useRef<UISFXBinding | null>(null);
  const ready = useRef<Promise<UISFXBinding | null> | null>(null);
  const [enabled, setEnabledState] = useState(false);

  // The sound library loads when the browser is idle, so it stays out of the first paint.
  useEffect(() => {
    let disposed = false;
    let resolve: (b: UISFXBinding | null) => void = () => {};
    ready.current = new Promise((r) => (resolve = r));
    const load = () =>
      import("uisfx")
        .then(({ bindUISFX }) => {
          if (disposed) return resolve(null);
          const next = bindUISFX(document, {
            pack: "organic",
            volume: 0.42,
            enabled: false,
            preferences: { key: "fleetops:sound" },
          });
          binding.current = next;
          setEnabledState(next.player.isEnabled());
          resolve(next);
        })
        .catch(() => resolve(null));
    const idle = "requestIdleCallback" in window;
    const id = idle ? window.requestIdleCallback(load, { timeout: 3000 }) : window.setTimeout(load, 1500);
    return () => {
      disposed = true;
      if (idle) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
      const current = binding.current;
      if (current) {
        current.unbind();
        void current.player.destroy();
      }
      binding.current = null;
    };
  }, []);

  const setEnabled = async (value: boolean) => {
    // A click on the sound switch before the idle load still works: wait for it.
    const player = (binding.current ?? (await ready.current))?.player;
    if (!player) return;
    player.setEnabled(value);
    setEnabledState(value);
    if (value && (await player.unlock())) player.play("toggle-on");
  };

  const play = useCallback((cue: CueName) => {
    binding.current?.player.play(cue);
  }, []);

  return <SoundContext.Provider value={{ enabled, setEnabled, play }}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const value = useContext(SoundContext);
  if (!value) throw new Error("useSound must be used inside SoundProvider");
  return value;
}
