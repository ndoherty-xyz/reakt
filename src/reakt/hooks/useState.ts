import { hookState, rendererState } from "../state";
import type { StateHook } from "./types";

export function useState<T>(initial: T): [T, (action: (prev: T) => T) => void] {
  // 1. find the old hook from the previous render
  const maybeOldHook =
    hookState.wipFiber?.alternate?.hooks?.[hookState.hookIndex];
  const oldHook =
    maybeOldHook?.type === "state" ? (maybeOldHook as StateHook<T>) : undefined;

  // 2. create the new hook
  const hook: StateHook<T> = {
    type: "state",
    state: oldHook ? oldHook.state : initial,
    queue: [],
  };

  // 3. drain the old hook's queue to compute new state
  const actions = oldHook ? oldHook.queue : [];
  for (const action of actions) {
    hook.state = action(hook.state);
  }

  // 4. setState placeholder for now
  const setState = (action: (prev: T) => T) => {
    hook.queue.push(action);

    // trigger re-render — same as what `render` does
    rendererState.wipRoot = {
      type: "ROOT",
      props: rendererState.currentRoot!.props,
      dom: rendererState.currentRoot!.dom,
      parent: null,
      child: null,
      sibling: null,
      alternate: rendererState.currentRoot,
      effectTag: "PLACEMENT",
    };
    rendererState.nextUnitOfWork = rendererState.wipRoot;
    rendererState.deletions = [];
  };

  // 5. push the new hook, increment index
  hookState.wipFiber!.hooks!.push(hook);
  hookState.hookIndex++;

  return [hook.state, setState];
}
