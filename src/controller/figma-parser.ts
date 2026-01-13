export function parseFigmaNode(node: any) {
  return {
    name: node.name,
    type: node.type,
    layout: node.layoutMode ?? null,
    children: Array.isArray(node.children)
      ? node.children.map(parseFigmaNode)
      : []
  };
}
