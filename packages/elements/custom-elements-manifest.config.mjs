// Builds custom-elements.json, the Custom Elements Manifest that editors and Storybook read.
// Lit's internal reactive state (`state: true`) is not public API, so it is left out.

/** Removes `state: true` properties from each element's fields and attributes. */
function omitInternalState() {
  const internal = new Map();
  return {
    name: 'omit-internal-state',
    analyzePhase({ ts, node }) {
      if (!ts.isClassDeclaration(node) || !node.name) return;
      const names = new Set();
      for (const member of node.members) {
        const isProperties =
          ts.isPropertyDeclaration(member) &&
          member.name.getText() === 'properties' &&
          member.initializer &&
          ts.isObjectLiteralExpression(member.initializer);
        if (!isProperties) continue;
        for (const prop of member.initializer.properties) {
          if (!ts.isPropertyAssignment(prop) || !ts.isObjectLiteralExpression(prop.initializer))
            continue;
          const isState = prop.initializer.properties.some(
            (option) =>
              ts.isPropertyAssignment(option) &&
              option.name.getText() === 'state' &&
              option.initializer.kind === ts.SyntaxKind.TrueKeyword,
          );
          if (isState) names.add(prop.name.getText());
        }
      }
      internal.set(node.name.getText(), names);
    },
    packageLinkPhase({ customElementsManifest }) {
      for (const module of customElementsManifest.modules) {
        for (const declaration of module.declarations ?? []) {
          const names = internal.get(declaration.name);
          if (!names?.size) continue;
          declaration.members = declaration.members?.filter((m) => !names.has(m.name));
          declaration.attributes = declaration.attributes?.filter(
            (a) => !names.has(a.fieldName ?? a.name),
          );
        }
      }
    },
  };
}

export default {
  globs: ['src/sf-*.ts'],
  outdir: '.',
  litelement: true,
  plugins: [omitInternalState()],
};
