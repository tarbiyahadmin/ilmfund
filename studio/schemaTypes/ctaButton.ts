import { defineType, defineField } from 'sanity';

export const ctaButton = defineType({
  name: 'ctaButton',
  type: 'object',
  title: 'CTA Button',
  fields: [
    defineField({ name: 'label', type: 'string', title: 'Label', validation: (r) => r.required() }),
    defineField({
      name: 'formPage',
      type: 'reference',
      title: 'Form page',
      to: [{ type: 'formPage' }],
      description: 'Buttons route to internal form pages only (/forms/…).',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'variant',
      type: 'string',
      title: 'Variant',
      options: { list: ['primary', 'accent'] },
      initialValue: 'primary',
    }),
  ],
});
