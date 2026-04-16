import type { Fiber } from "./types";

export function commitWork(fiber: Fiber | null): void {
  if (!fiber) return;

  let parentFiber = fiber.parent;
  while (parentFiber && !parentFiber.dom) {
    parentFiber = parentFiber.parent;
  }
  const parentDom = parentFiber!.dom!;

  if (fiber.effectTag === "PLACEMENT" && fiber.dom) {
    parentDom.appendChild(fiber.dom);
  } else if (fiber.effectTag === "UPDATE" && fiber.dom) {
    for (const key of Object.keys(fiber.props)) {
      if (key === "children") continue;
      (fiber.dom as any)[key] = fiber.props[key];
    }
  } else if (fiber.effectTag === "DELETION") {
    commitDeletion(fiber, parentDom);
    return;
  }

  commitWork(fiber.child);
  commitWork(fiber.sibling);
}

function commitDeletion(fiber: Fiber, domParent: Node): void {
  if (fiber.dom) {
    domParent.removeChild(fiber.dom);
  } else {
    if (fiber.child) {
      commitDeletion(fiber.child, domParent);
    }
  }
}

export function runEffects(fiber: Fiber | null): void {
  if (!fiber) return;

  fiber.hooks?.forEach((hook) => {
    if (hook.type === "effect") {
      hook.cleanup?.();
      const newCleanup = hook.effect?.();
      hook.effect = null;
      if (newCleanup) hook.cleanup = newCleanup;
    }
  });

  runEffects(fiber.child);
  runEffects(fiber.sibling);
}
