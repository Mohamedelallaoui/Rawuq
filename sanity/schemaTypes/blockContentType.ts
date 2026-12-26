import {defineType, defineArrayMember} from 'sanity'
import {ImageIcon} from '@sanity/icons'

export const blockContentType = defineType({
  title: 'محتوى المقال',
  name: 'blockContent',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'نص عادي', value: 'normal'},
        {title: 'عنوان رئيسي (H1)', value: 'h1'},
        {title: 'عنوان فرعي (H2)', value: 'h2'},
        {title: 'عنوان فرعي (H3)', value: 'h3'},
        {title: 'عنوان فرعي (H4)', value: 'h4'},
        {title: 'اقتباس', value: 'blockquote'},
      ],
      lists: [{title: 'قائمة نقطية', value: 'bullet'}],
      marks: {
        decorators: [
          {title: 'عريض', value: 'strong'},
          {title: 'مائل', value: 'em'},
        ],
        annotations: [
          {
            title: 'رابط',
            name: 'link',
            type: 'object',
            fields: [
              {
                title: 'الرابط (URL)',
                name: 'href',
                type: 'url',
              },
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: 'image',
      title: 'صورة',
      icon: ImageIcon,
      options: {hotspot: true},
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'النص البديل',
        },
      ],
    }),
  ],
})
