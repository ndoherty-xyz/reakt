import { hookState } from "../state";
import type { EffectHook } from "./types";

export function useEffect(callback: () => void | (() => void), deps?: any[]) {
  // get old hook
  const maybeOldHook =
    hookState.wipFiber?.alternate?.hooks?.[hookState.hookIndex];
  const oldHook =
    maybeOldHook?.type === "effect" ? (maybeOldHook as EffectHook) : undefined;

  let isRunning = false;
  if (!oldHook) {
    isRunning = true; // first render, always run
  } else if (!deps) {
    isRunning = true; // no deps array given, run every time
  } else if (
    !oldHook.deps ||
    oldHook.deps.length !== deps.length ||
    oldHook.deps.some((dep, i) => !Object.is(dep, deps[i]))
  ) {
    isRunning = true;
  }

  const newHook: EffectHook = {
    type: "effect",
    effect: isRunning ? callback : null,
    cleanup: oldHook?.cleanup ?? null,
    deps,
  };

  hookState.wipFiber.hooks.push(newHook);
  hookState.hookIndex++;
}
