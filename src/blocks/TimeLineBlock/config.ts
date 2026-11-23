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
  name: 'addJobToTimeline',
  type: 'array',
  label: 'Add Job to Timeline ',
  labels: {
    plural: 'Add Jobs to Timeline',
    singular: 'Add Job ',
  },

  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'jobTitleRole',
          type: 'relationship',
          relationTo: 'jobtitlesposition',
          hasMany: true,
          label: 'Job Title / Role',
        },
        {
          name: 'company',
          type: 'text',
          label: 'Company Name',
        },
      ],
    },
    {
      type: 'row',
      fields: [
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
      ],
    },

    {
      type: 'row',
      fields: [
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
      ],
    },

    {
      name: 'companyProfile',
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
      label: 'Add About Company Profile',
    },
    {
      name: 'roleOverview',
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
      label: 'Add Project Outline Content',
    },
    {
      name: 'skillsApplied',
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
      label: 'Add Skills Applied Content',
    },

    // {
    //   name: 'jobLocation',
    //   type: 'select',
    //   options: [{ label: 'Remote', value: 'remote' }],
    //   defaultValue: 'remote',
    //   hasMany: true, // Set to true for multiple selections
    //   admin: {
    //     isClearable: true,
    //   },
    // },

    {
      name: 'locations',
      type: 'relationship',
      relationTo: 'locations',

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
      type: 'json',
      admin: {
        description: 'Add your timeline JSON here',
      }, // required
    },
  ],
  labels: {
    plural: ' Timeline Block Label',
    singular: 'Timeline Block Label',
  },
}
