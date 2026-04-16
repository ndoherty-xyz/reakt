import type { Hook } from "./hooks/types";

export const TextElementType = "TEXT_ELEMENT";

export type ReaktProps = {
  [key: string]: any;
  children: ReaktElement[];
};

export type ReaktElement = {
  type: string;
  props: ReaktProps;
};

export type ReaktChild =
  | ReaktElement
  | string
  | number
  | boolean
  | null
  | undefined;

export type Fiber = {
  type: string | ((props: ReaktProps) => ReaktElement);
  props: ReaktProps;
  dom: HTMLElement | Text | null;
  parent: Fiber | null;
  child: Fiber | null;
  sibling: Fiber | null;

  alternate: Fiber | null;
  effectTag: "PLACEMENT" | "UPDATE" | "DELETION" | null;

  hooks?: Hook[];
};
