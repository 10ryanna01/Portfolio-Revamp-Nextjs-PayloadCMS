import type { Block, Field, CollectionConfig } from 'payload'

import { linkGroup } from '../../fields/linkGroup'

import {
  BlocksFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
  lexicalHTMLField,
  InlineCodeFeature,
} from '@payloadcms/richtext-lexical'

const AddJobToTimeline: Field = {
  // ...
  name: 'addJobToTimeline',
  type: 'array',
  label: 'Add Job to Timeline',
  labels: {
    singular: 'Add Job to Timeline',
    plural: 'Add Jobs to Timeline',
  },
  fields: [
    // {
    //   name: 'position',
    //   type: 'text',
    // },
    {
      name: 'jobTitleRole',
      type: 'relationship',
      relationTo: 'jobtitlesposition',
      hasMany: true,
    },
    {
      name: 'company',
      type: 'text',
    },
    {
      name: 'roleOverview',
      type: 'text',
    },
    {
      name: 'skillsApplied',
      type: 'text',
    },
    {
      name: 'jobYear',
      type: 'text',
    },
    { name: 'startMonth', type: 'text' },
    {
      name: 'endingMonth',
      type: 'text',
    },
    // { name: 'jobLocation', type: 'text' },

    {
      name: 'jobLocation',
      type: 'select',
      options: [{ label: 'Remote', value: 'remote' }],
      defaultValue: 'remote',
      hasMany: true, // Set to true for multiple selections
      admin: {
        isClearable: true,
      },
    },

    {
      name: 'additionalSkillsContent',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            InlineCodeFeature(),
          ]
        },
      }),
      label: 'Add Additional Skills Content',
      required: true,
    },

    {
      name: 'locations',
      type: 'relationship',
      relationTo: 'locations',
      hasMany: true,
    },

    {
      name: 'jobMonthStartDate',
      type: 'relationship',
      relationTo: 'jobMonthDate',
      hasMany: true,
    },
    {
      name: 'jobYearStartDate',
      type: 'relationship',
      relationTo: 'jobYearDate',
      hasMany: true,
    },

    {
      name: 'jobMonthEndDate',
      type: 'relationship',
      relationTo: 'jobMonthDate',
      hasMany: true,
    },

    {
      name: 'jobYearEndDate',
      type: 'relationship',
      relationTo: 'jobYearDate',
      hasMany: true,
    },

    // Virtual field to display category titles
    // todo -- add these fields as  dynamic from custom collections
    //  Job Year: test job year  eg: Job Years
    // Start Month: test start month  eg: Job Calender month
    // Ending Month: test Endingmonth  eg: Job Calender month

    // ...
  ],
}

export const TimeLineBlock: Block = {
  slug: 'timelinefeed',
  interfaceName: 'TimeLineBlock',
  fields: [
    AddJobToTimeline,

    {
      name: 'timelineJSON', // required
      type: 'json', // required
      // required: true,
    },

    // linkGroup({
    //   appearances: ['default', 'outline'],
    //   overrides: {
    //     maxRows: 1,
    //   },
    // }),
  ],
  labels: {
    plural: 'Timeline Block Label',
    singular: 'Timeline Block Label',
  },
}
