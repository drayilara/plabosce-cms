import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'cms_media',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'description',
      type: 'text',
      required: true,
    },
  ],
  upload: {
    disableLocalStorage: true,
    /* @ts-ignore */
    staticURL: process.env.S3_ENDPOINT || '',
  },
}
