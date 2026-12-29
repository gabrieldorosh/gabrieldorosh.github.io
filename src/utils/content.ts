import { getCollection } from "astro:content";

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;

/** Projects shown on Work, in order. Leaves out drafts and `listed: false`. */
export const getListedProjects = async () =>
  (await getCollection("projects", ({ data }) => !data.draft && data.listed)).sort(byOrder);

/** Stories that are live, in order. Leaves out drafts. */
export const getLiveStories = async () => (await getCollection("stories", ({ data }) => !data.draft)).sort(byOrder);
