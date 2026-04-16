import { commitWork, runEffects } from "./commit";
import { performUnitOfWork } from "./reconciler";
import { rendererState } from "./state";
import type { ReaktElement } from "./types";

export function render(element: ReaktElement, container: HTMLElement): void {
  rendererState.wipRoot = {
    type: "ROOT",
    props: { children: [element] },
    dom: container,
    parent: null,
    child: null,
    sibling: null,
    alternate: rendererState.currentRoot,
    effectTag: "PLACEMENT",
  };
  rendererState.nextUnitOfWork = rendererState.wipRoot;
  rendererState.deletions = [];
}

function workLoop(deadline: IdleDeadline): void {
  let shouldYield = false;
  while (rendererState.nextUnitOfWork && !shouldYield) {
    rendererState.nextUnitOfWork = performUnitOfWork(
      rendererState.nextUnitOfWork,
    );
    shouldYield = deadline.timeRemaining() < 1;
  }

  if (rendererState.nextUnitOfWork === null && rendererState.wipRoot) {
    rendererState.deletions.forEach(commitWork);
    commitWork(rendererState.wipRoot.child);
    runEffects(rendererState.wipRoot);
    rendererState.currentRoot = rendererState.wipRoot;
    rendererState.wipRoot = null;
  }

  requestIdleCallback(workLoop);
}

requestIdleCallback(workLoop);
