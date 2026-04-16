import type { ReaktChild, ReaktElement } from "./types";

export function createElement(
  type: string,
  props: any,
  ...children: ReaktChild[]
): ReaktElement {
  return {
    type,
    props: {
      ...props,
      children: children
        .filter((child) => child !== null && child !== true && child !== false)
        .map((child) =>
          typeof child === "object"
            ? child
            : createTextElement(child as string | number),
        ),
    },
  };
}

function createTextElement(text: string | number): ReaktElement {
  return {
    type: "TEXT_ELEMENT",
    props: {
      nodeValue: String(text),
      children: [],
    },
  };
}
