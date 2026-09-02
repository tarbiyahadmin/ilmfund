import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

const DOCUMENT_TYPES = [
  'siteSettings',
  'financialAidPage',
  'formPage',
  'thankYouPage',
]

export default defineConfig({
  name: 'default',
  title: 'Ilm Fund Scholarship',

  projectId: 'tl5v5x09',
  dataset: 'production',

  plugins: [
    structureTool({
      name: 'structure',
      title: 'Structure',
      structure: (S) =>
        S.list()
          .title('Content')
          .items(
            S.documentTypeListItems().filter((item) => DOCUMENT_TYPES.includes(item.getId() ?? ''))
          ),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
