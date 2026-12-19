import { createComponent, type EventName, type ReactWebComponent } from '@lit/react';
import * as React from 'react';

type Events = Record<string, EventName | string>;

interface Options<Element extends HTMLElement, Handlers extends Events> {
  tagName: string;
  elementClass: new () => Element;
  displayName: string;
  /** Property name to attribute name, for every public property of the element. */
  attributes: Record<string, string>;
  /** Handler prop name to DOM event name. */
  events?: Handlers;
}

/**
 * Wraps one element as a React component. In the browser this is `@lit/react`'s wrapper,
 * which sets properties and attaches event listeners. On the server that wrapper leaves
 * the element's properties out of the HTML, so the first paint would show every element
 * in its default state. Sweepframe's properties all have attributes, so the server
 * render writes them as attributes instead and the page looks right before hydration.
 */
export function wrap<Element extends HTMLElement, Handlers extends Events = Record<never, never>>(
  options: Options<Element, Handlers>,
): ReactWebComponent<Element, Handlers> {
  const { tagName, elementClass, displayName, attributes, events } = options;
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, elementClass);
  }
  const component = createComponent({ tagName, elementClass, react: React, displayName, events });
  if (typeof window !== 'undefined') return component;

  const handlers = new Set(Object.keys(events ?? {}));
  const server = (props: Record<string, unknown>) => {
    const out: Record<string, unknown> = {};
    for (const [name, value] of Object.entries(props)) {
      if (handlers.has(name)) continue;
      const attribute = attributes[name];
      if (!attribute) out[name] = value;
      else if (value === true) out[attribute] = '';
      else if (value !== false && value != null) out[attribute] = String(value);
    }
    return React.createElement(tagName, out);
  };
  server.displayName = displayName;
  return server as unknown as ReactWebComponent<Element, Handlers>;
}
