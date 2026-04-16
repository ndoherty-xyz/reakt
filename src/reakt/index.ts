import { createElement } from "./createElement";
import { useEffect } from "./hooks/useEffect";
import { useState } from "./hooks/useState";
import { render } from "./render";

const Reakt = {
  createElement,
  render,
  useEffect,
  useState,
};

export default Reakt;
export { createElement, render, useState, useEffect };
export type { Hook, StateHook, EffectHook } from "./hooks/types";
export type { ReaktElement, Fiber } from "./types";
