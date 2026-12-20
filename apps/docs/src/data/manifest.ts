// Reads each element's attributes, slots, events and parts from the Custom Elements
// Manifest that @sweepframe/elements ships, so the reference tables cannot go stale.
import manifest from '@sweepframe/elements/custom-elements.json';

interface Named {
  name: string;
  description?: string;
  type?: { text: string };
  default?: string;
}

export interface Api {
  tag: string;
  className: string;
  description: string;
  attributes: Named[];
  slots: Named[];
  events: Named[];
  parts: Named[];
  properties: Named[];
}

const declarations = (
  manifest as { modules: { declarations?: Record<string, unknown>[] }[] }
).modules
  .flatMap((module) => module.declarations ?? [])
  .filter((declaration) => declaration.tagName);

export function api(tag: string): Api | undefined {
  const d = declarations.find((declaration) => declaration.tagName === tag) as
    | Record<string, never>
    | undefined;
  if (!d) return undefined;
  return {
    tag,
    className: d.name,
    // The first paragraph, without the design grammar's rule numbers.
    description: String(d.description ?? '')
      .replace(/ \((?:[A-Z]\d+(?:, )?)+\)/g, '')
      .trim(),
    attributes: d.attributes ?? [],
    slots: d.slots ?? [],
    events: d.events ?? [],
    parts: d.cssParts ?? [],
    properties: d.cssProperties ?? [],
  };
}
