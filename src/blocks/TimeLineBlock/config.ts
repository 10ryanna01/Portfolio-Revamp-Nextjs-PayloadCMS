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
  label: '  Job to Timeline',
  labels: {
    singular: 'Job to Timeline',
    plural: 'Jobs to Timeline',
  },

  admin: {
    components: {
      RowLabel: {
        path: 'src/components/TimelineCustomRowLabel/TimelineCustomRowLabel.tsx#TimelineCustomRowLabel',
      },
    },
  },

  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'companyNameinfo',
          type: 'text',
          label: 'Company Name',
        },
        {
          name: 'jobTitleRole',
          type: 'relationship',
          relationTo: 'jobtitlesposition',
          hasMany: false,
          label: 'Job Title  Role',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'showExtraField',
          label: 'Add Link to Company Name',
          type: 'checkbox',

          defaultValue: false,
        },
        {
          name: 'extraDetails',
          type: 'text',
          label: 'Link to Company Name',

          admin: {
            condition: (_, siblingData) => {
              return Boolean(siblingData?.showExtraField)
            },
            width: '100%',
          },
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
          admin: {
            allowEdit: false,
            allowCreate: false,
          },
        },
        {
          name: 'jobYearStartDate',
          type: 'relationship',
          relationTo: 'jobYearDate',
          hasMany: true,
          admin: {
            allowEdit: false,
          },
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
          admin: {
            allowEdit: false,
            allowCreate: false,
          },
        },

        {
          name: 'jobYearEndDate',
          type: 'relationship',
          relationTo: 'jobYearDate',
          hasMany: true,
          admin: {
            allowEdit: false,
          },
        },
      ],
    },
    // linkGroup({
    //   overrides: {
    //     maxRows: 2,
    //   },
    // }),

    {
      name: 'locations',
      type: 'relationship',
      relationTo: 'locations',
      admin: {
        allowEdit: false,
        allowCreate: false,
      },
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
