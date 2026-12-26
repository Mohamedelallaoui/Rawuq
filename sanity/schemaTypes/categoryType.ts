import {TagIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const categoryType = defineType({
  name: 'category',
  title: 'تصنيف',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'الاسم',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'الرابط',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'الوصف',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'parent',
      title: 'التصنيف الرئيسي',
      type: 'reference',
      to: [{type: 'category'}],
      description: 'اتركه فارغاً إذا كان هذا تصنيفاً رئيسياً',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      parent: 'parent.title',
    },
    prepare({title, parent}) {
      return {
        title,
        subtitle: parent ? `← ${parent}` : 'تصنيف رئيسي',
      }
    },
  },
})