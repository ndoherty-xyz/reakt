import type { Fiber } from "./types";

export const rendererState = {
  nextUnitOfWork: null as Fiber | null,
  wipRoot: null as Fiber | null,
  currentRoot: null as Fiber | null,
  deletions: [] as Fiber[],
};

export const hookState = {
  wipFiber: null as Fiber | null,
  hookIndex: 0,
};
