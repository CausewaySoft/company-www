import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

export type Service = CollectionEntry<'project'>['data']['deliverables'][number]['service'];

/** What WorkIndex renders for one project */
export interface Project {
  slug: string;
  title: string;
  kind: string;
  description: string;
  outcome: string;
  tags: string[];
  ownership: 'client' | 'own';
  /** One per deliverable; the one for the page's service first */
  links: { label: string; href: string }[];
  image: { src: ImageMetadata; alt: string };
  /** /work/<slug>, when the entry has a written case study (a Markdown body) */
  caseStudyHref?: string;
}

export const caseStudyHref = (slug: string) => `/work/${slug}`;

/** A project gets a case-study page only once its entry has a body */
export const hasCaseStudy = (entry: CollectionEntry<'project'>) =>
  Boolean(entry.body?.replace(/<!--[\s\S]*?-->/g, '').trim());

/** Published projects with a written case study, for /work/[slug] */
export async function getCaseStudies() {
  const entries = await getCollection('project', (entry) => !entry.data.draft && hasCaseStudy(entry));
  return entries.sort(byOrder);
}

const byOrder = (a: CollectionEntry<'project'>, b: CollectionEntry<'project'>) =>
  a.data.order - b.data.order || a.data.title.localeCompare(b.data.title);

interface Options {
  /** Only projects that include this service, showing that deliverable */
  service?: Service;
  /** Only projects marked featured */
  featured?: boolean;
}

export async function getProjects({ service, featured }: Options = {}): Promise<Project[]> {
  const entries = await getCollection(
    'project',
    ({ data }) =>
      !data.draft &&
      (!featured || data.featured) &&
      (!service || data.deliverables.some((d) => d.service === service))
  );

  return entries
    .sort(byOrder)
    .map((entry) => {
      const { id, data } = entry;
      // The deliverable for this page leads: its screenshot and its link first
      const deliverables = service
        ? [...data.deliverables].sort((a, b) => Number(b.service === service) - Number(a.service === service))
        : data.deliverables;
      const [lead] = deliverables;

      return {
        slug: id,
        title: data.title,
        kind: data.kind,
        description: data.description,
        outcome: data.outcome,
        tags: data.tags,
        ownership: data.ownership,
        links: deliverables.map((d) => ({ label: d.linkLabel, href: d.href })),
        image: { src: lead.image, alt: lead.alt },
        caseStudyHref: hasCaseStudy(entry) ? caseStudyHref(id) : undefined,
      };
    });
}
