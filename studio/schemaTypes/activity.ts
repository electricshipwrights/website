import {RiArchive2Line} from 'react-icons/ri'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const activity = defineType({
  name: 'activity',
  title: 'Activity',
  type: 'object',
  icon: RiArchive2Line,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'programs',
      type: 'array',
      description: 'Shown in this order. Drag to reorder.',
      validation: (rule) => rule.unique(),
      of: [defineArrayMember({type: 'reference', to: [{type: 'program'}]})],
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'description',
    },
  },
})
