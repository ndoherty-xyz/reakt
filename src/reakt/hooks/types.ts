export type Hook = StateHook | EffectHook;

export type StateHook<T = any> = {
  type: "state";
  state: T;
  queue: Array<(prev: T) => T>;
};

export type EffectHook = {
  type: "effect";
  effect: (() => void | (() => void)) | null; // the fn to run
  cleanup: (() => void) | null; // the cleanup from last run
  deps: any[] | undefined; // deps to compare
};
