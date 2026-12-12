import { defineType, defineField } from 'sanity';
import { seoFields } from './seo';

export const formPage = defineType({
  name: 'formPage',
  type: 'document',
  title: 'Form Page',
  groups: [
    { name: 'content', title: 'Content' },
    { name: 'form', title: 'Embedded form' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      group: 'content',
      validation: (r) => r.required(),
      description: 'Shown above the form, such as “Apply for Scholarship” or “Support the Ilm Fund”.',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      group: 'content',
      options: { source: 'title' },
      validation: (r) => r.required(),
      description: 'Public URL: /forms/[slug]. Use lowercase letters, numbers, and hyphens.',
    }),
    defineField({
      name: 'intro',
      type: 'array',
      title: 'Intro (optional)',
      group: 'content',
      of: [{ type: 'block' }],
      description: 'Optional rich text above the embedded form.',
    }),
    defineField({
      name: 'embedFormUrl',
      type: 'string',
      title: 'Embedded form URL',
      group: 'form',
      validation: (r) => r.required().min(1),
      description:
        'Enter the full Jotform URL or the form ID. Use the full URL for secure payment forms hosted at pci.jotform.com. In Jotform settings, set the thank-you redirect to this site’s /thank-you page.',
    }),
    defineField({
      name: 'embedMinWidth',
      type: 'number',
      title: 'Minimum form width in pixels',
      group: 'form',
      description: 'Optional. Set this if a fixed-width form widget overflows on phones. The embed scales to fit the screen.',
      validation: (r) => r.integer().positive(),
    }),
    ...seoFields,
  ],
  preview: {
    select: { title: 'title', slug: 'slug.current' },
    prepare({ title, slug }: { title?: string; slug?: string }) {
      return { title: title || 'Form page', subtitle: slug ? `/forms/${slug}` : undefined };
    },
  },
});
