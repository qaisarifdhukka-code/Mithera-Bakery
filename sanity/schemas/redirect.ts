import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'redirect',
  title: '301 Redirect',
  type: 'document',
  fields: [
    defineField({
      name: 'source',
      title: 'Source Path',
      type: 'string',
      description: 'Path to redirect from (e.g. /old-product). Must start with /',
      validation: (Rule) =>
        Rule.required().custom((val) =>
          typeof val === 'string' && val.startsWith('/') ? true : 'Source path must start with /'
        ),
    }),
    defineField({
      name: 'destination',
      title: 'Destination URL / Path',
      type: 'string',
      description: 'Path or full URL to redirect to (e.g. /shop or https://mitherasweets.com/shop)',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'permanent',
      title: 'Permanent (301)',
      type: 'boolean',
      initialValue: true,
      description: 'Keep enabled for 301 permanent redirects (recommended for SEO).',
    }),
    defineField({
      name: 'isActive',
      title: 'Active',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      source: 'source',
      destination: 'destination',
      isActive: 'isActive',
    },
    prepare({ source, destination, isActive }) {
      return {
        title: `${source} → ${destination}`,
        subtitle: isActive ? 'Active (301)' : 'Inactive',
      };
    },
  },
});
