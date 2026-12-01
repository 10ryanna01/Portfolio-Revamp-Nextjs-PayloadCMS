import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import { slugField } from 'payload'

export const Locations: CollectionConfig = {
  slug: 'locations',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'locationZone',
      type: 'text',
      maxLength: 1,
      defaultValue: 'R',
      admin: {
        description:
          'Tooltip: insert zones 1 through 8 for London, or R for Remote, and I for international',
      },
    },
    slugField({
      position: undefined,
    }),
  ],
}
