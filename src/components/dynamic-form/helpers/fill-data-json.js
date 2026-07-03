export function fillDataJson(original, values) {
  const clone = structuredClone(original);

  function traverse(node, valuesRef) {
    if (!node) return;

    const { element_type, name } = node;

    if (element_type.type === 'simple_type') {
      const val = valuesRef?.[name];

      if (val !== undefined) {
        node.element_type.value = val;
      }

      return;
    }

    const groups = element_type.children ?? [];

    groups.forEach((group) => {
      group.forEach((child) => {
        traverse(child, valuesRef?.[name] ?? valuesRef);
      });
    });
  }

  traverse(clone.appHdr.element, values.AppHdr);

  return clone;
}
