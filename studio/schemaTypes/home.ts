import {defineArrayMember, defineField, defineType} from 'sanity'

export const home = defineType({
  name: 'home',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      // hidden: true,
      initialValue: 'Electric Shipwrights Society',
    }),
    defineField({
      name: 'description',
      type: 'text',
    }),
    defineField({
      name: 'activities',
      type: 'array',
      description: 'Sections on the home page. Drag to reorder.',
      of: [defineArrayMember({type: 'activity'})],
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({title}) {
      return {
        title: title,
      }
    },
  },
})
