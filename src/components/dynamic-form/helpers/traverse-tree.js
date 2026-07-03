export function traverseTree(node, visitor, path = []) {
  if (!node) return;

  const currentPath = [...path, node.name];

  visitor?.(node, currentPath);

  const groups = node?.element_type?.children ?? [];

  groups.forEach((group) => {
    group.forEach((child) => {
      traverseTree(child, visitor, currentPath);
    });
  });
}
