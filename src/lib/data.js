import { projects } from '../data/projects.js';
import { categories, statuses } from '../data/site.js';

export const bySlug = (slug) => projects.find((p) => p.slug === slug);
export const categoryLabel = (c) => categories[c]?.label ?? c;
export const statusLabel = (s) => statuses[s] ?? s;
export const countBy = (key, value) => projects.filter((p) => p[key] === value).length;
export { projects, categories, statuses };
