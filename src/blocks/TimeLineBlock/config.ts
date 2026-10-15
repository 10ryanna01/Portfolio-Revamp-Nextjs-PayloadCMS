import type { Block, Field } from 'payload'

import { linkGroup } from '../../fields/linkGroup'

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
    {
      name: 'position',
      type: 'text',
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
    { name: 'jobLocation', type: 'text' },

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
      required: true,
    },

    linkGroup({
      appearances: ['default', 'outline'],
      overrides: {
        maxRows: 2,
      },
    }),
  ],
  labels: {
    plural: 'Timeline Block Label',
    singular: 'Timeline Block Label',
  },
}
