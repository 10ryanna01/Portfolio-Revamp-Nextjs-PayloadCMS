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
      name: 'companyNameinfo',
      type: 'text',
      label: 'Company Name',
    },

    {
      name: 'showExtraField',
      label: 'Show Extra Field link',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'extraDetails',
      type: 'text',
      admin: {
        condition: (data, siblingData) => {
          return Boolean(siblingData?.showExtraField)
        },
      },
    },
    // {
    //   name: 'value',
    //   type: 'checkbox',
    //   label: 'Value',
    //   required: true,
    //   admin: {
    //     condition: (_, siblingData) => siblingData.type !== 'rvalue',
    //   },
    // },
    // {
    //   name: 'rvalue',
    //   type: 'text',
    //   label: 'Value',
    //   admin: {
    //     condition: (_, siblingData) => siblingData.type === 'rvalue',
    //   },
    // },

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
    linkGroup({
      overrides: {
        maxRows: 2,
      },
    }),

    {
      name: 'locations',
      type: 'relationship',
      relationTo: 'locations',

      hasMany: true,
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
