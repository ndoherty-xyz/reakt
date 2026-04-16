import { hookState, rendererState } from "./state";
import { TextElementType, type Fiber, type ReaktElement } from "./types";

export function performUnitOfWork(fiber: Fiber): Fiber | null {
  if (typeof fiber.type === "function") {
    hookState.wipFiber = fiber;
    hookState.wipFiber.hooks = [];
    hookState.hookIndex = 0;
    const children = [fiber.type(fiber.props)];
    reconcileChildren(fiber, children);
  } else {
    if (!fiber.dom) {
      fiber.dom = createDomForFiber(fiber);
    }
    reconcileChildren(fiber, fiber.props.children);
  }

  if (fiber.child) return fiber.child;

  let nextFiber: Fiber | null = fiber;
  while (nextFiber) {
    if (nextFiber.sibling) return nextFiber.sibling;
    nextFiber = nextFiber.parent;
  }

  return null;
}

function reconcileChildren(fiber: Fiber, children: ReaktElement[]): void {
  let i = 0;
  let oldFiber: Fiber | null = fiber.alternate?.child ?? null;
  let previousSibling: Fiber | null = null;

  while (i < children.length || oldFiber != null) {
    let childFiber: Fiber | null = null;
    const child = children[i];

    if (child && oldFiber && oldFiber.type === child.type) {
      childFiber = {
        type: children[i].type,
        props: children[i].props,
        dom: oldFiber.dom,
        parent: fiber,
        child: null,
        sibling: null,
        alternate: oldFiber,
        effectTag: "UPDATE",
      };
    } else if (child && (!oldFiber || oldFiber.type !== child.type)) {
      childFiber = {
        type: children[i].type,
        props: children[i].props,
        dom: null,
        parent: fiber,
        child: null,
        sibling: null,
        alternate: null,
        effectTag: "PLACEMENT",
      };
    } else if (oldFiber && (!child || oldFiber.type !== child.type)) {
      oldFiber.effectTag = "DELETION";
      rendererState.deletions.push(oldFiber);
    }

    if (childFiber) {
      if (i === 0) {
        fiber.child = childFiber;
      } else if (previousSibling) {
        previousSibling.sibling = childFiber;
      }
      previousSibling = childFiber;
    }

    oldFiber = oldFiber?.sibling ?? null;
    i++;
  }
}

function createDomForFiber(fiber: Fiber): HTMLElement | Text {
  if (typeof fiber.type === "function") {
    throw new Error("createDomForFiber called on function component");
  }

  let dom: HTMLElement | Text;
  if (fiber.type === TextElementType) {
    dom = document.createTextNode("");
    dom.nodeValue = fiber.props.nodeValue;
  } else {
    dom = document.createElement(fiber.type);
    for (const key of Object.keys(fiber.props)) {
      if (key === "children") continue;
      (dom as any)[key] = fiber.props[key];
    }
  }

  return dom;
}
