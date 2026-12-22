import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'seo',
  title: 'SEO & Social Settings',
  type: 'object',
  fields: [
    defineField({
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
      description: 'Recommended: 50–60 characters. Leave blank to use the default page/product title.',
      validation: (Rule) => Rule.max(70).warning('Meta titles longer than 60-70 characters may be truncated in search results.'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      description: 'Recommended: 140–160 characters.',
      validation: (Rule) => Rule.max(170).warning('Meta descriptions longer than 160 characters may be truncated.'),
    }),
    defineField({
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      description: 'Optional custom canonical URL (e.g. https://mitherasweets.com/shop). Leave blank to use the current page URL.',
    }),
    defineField({
      name: 'noindex',
      title: 'Noindex (Hide from Search Engines)',
      type: 'boolean',
      initialValue: false,
      description: 'Enable to add noindex, nofollow and exclude this page from sitemap.xml.',
    }),
    defineField({
      name: 'ogImage',
      title: 'Social Share Image (Open Graph)',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Image ALT Text',
          type: 'string',
        }),
      ],
    }),
  ],
});
