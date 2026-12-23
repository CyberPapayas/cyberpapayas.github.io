export const pilot = 'https://civil-digital-defense-commons.github.io/knowledge/';
const kinds = ['CDP', 'CDAC', 'CDA', 'CDAV'];
const links = ['associatedWithActivity', 'involvesAsset', 'potentiallyExposedThrough'];

export interface Item {
  id: string;
  name: string;
  description: string;
  targets: string[];
}

// Read the compact MVP 1 profile only. Never follow arbitrary context URLs.
async function catalog(kind: string, index: number): Promise<Item[]> {
  const response = await fetch(`${pilot}pilot/catalogs/${kind}.jsonld`, {
    signal: AbortSignal.timeout(15000), credentials: 'omit', referrerPolicy: 'no-referrer',
  });
  if (!response.ok) throw new Error(kind);
  const doc = await response.json();
  const nodes = doc['@graph'];
  if (doc['@context'] !== '../contexts/mvp1-v0.1.jsonld' || !Array.isArray(nodes) || !nodes.length)
    throw new Error(kind);
  const ids = new Set<string>();
  return nodes.map(node => {
    const id = node['@id'];
    const name = node.label?.es;
    const description = node.description?.es;
    if (node['@type'] !== kind || typeof id !== 'string' ||
        !new RegExp(`^id:${kind}-[0-9]{3,}$`).test(id) || ids.has(id) ||
        typeof name !== 'string' || !name.trim() || typeof description !== 'string' || !description.trim())
      throw new Error(kind);
    ids.add(id);
    const targets = (node[links[index]] ?? []).map((ref: {'@id': string}) => ref['@id']);
    if (kind === 'CDAC' && !targets.length) throw new Error(kind);
    return {id, name, description, targets};
  });
}

export async function loadKnowledge() {
  const catalogs = await Promise.all(kinds.map(catalog));
  catalogs.forEach((items, i) => {
    const next = new Set(catalogs[i + 1]?.map(item => item.id));
    if (items.some(item => item.targets.some(id => !next.has(id)))) throw new Error(kinds[i]);
  });
  return catalogs;
}
