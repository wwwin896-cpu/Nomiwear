import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: rule => rule.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 } }),
    defineField({ name: 'price', title: 'Price (USD)', type: 'number', validation: rule => rule.required().min(0) }),
    defineField({ name: 'compareAtPrice', title: 'Compare At Price', type: 'number' }),
    defineField({ name: 'category', title: 'Category', type: 'string', options: { list: [
      { title: 'Traditional Glasses', value: 'traditional' },
      { title: 'AI Smart Glasses', value: 'ai' },
    ]}}),
    defineField({ name: 'subcategory', title: 'Subcategory', type: 'string', options: { list: [
      { title: 'Optical', value: 'optical' },
      { title: 'Sunglasses', value: 'sunglasses' },
      { title: 'Blue Light', value: 'blue-light' },
      { title: 'Gaming', value: 'gaming' },
      { title: 'Driving', value: 'driving' },
      { title: 'AI', value: 'ai' },
    ]}}),
    defineField({ name: 'images', title: 'Images', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
    defineField({ name: 'features', title: 'Features', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'lensOptions', title: 'Lens Options', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'frameMaterial', title: 'Frame Material', type: 'string' }),
    defineField({ name: 'frameShape', title: 'Frame Shape', type: 'string' }),
    defineField({ name: 'collections', title: 'Collections', type: 'array', of: [{ type: 'string' }] }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'category', media: 'images.0' },
  },
});
