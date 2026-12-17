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

export const HeaderBlockComponent: Block = {
  slug: 'headerBlockComponent',
  interfaceName: 'HeaderBlockComponent',

  fields: [
    {
      name: 'headerImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'headerText',
      type: 'text',
      label: 'Header Text',
    },
    linkGroup({
      overrides: {
        maxRows: 2,
      },
    }),
  ],
}
