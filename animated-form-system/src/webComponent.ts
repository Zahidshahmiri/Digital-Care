import React from 'react';
import ReactDOM from 'react-dom/client';
import { AnimatedForm } from './components/AnimatedForm';
import type { AnimatedFormProps } from './components/AnimatedForm';

export function render(
  elementOrSelector: string | HTMLElement,
  props: AnimatedFormProps
): void {
  let element: HTMLElement | null;

  if (typeof elementOrSelector === 'string') {
    element = document.querySelector(elementOrSelector);
  } else {
    element = elementOrSelector;
  }

  if (!element) {
    console.error(`Element not found: ${elementOrSelector}`);
    return;
  }

  const root = ReactDOM.createRoot(element);
  root.render(React.createElement(AnimatedForm, props));
}

if (typeof window !== 'undefined') {
  (window as any).AnimatedForm = {
    render,
  };
}

export default { render };
