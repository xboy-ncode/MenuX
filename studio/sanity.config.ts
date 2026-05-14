import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'



export default defineConfig({
  name: 'default',
  title: 'MenuX Demo',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID || '',
  dataset: process.env.SANITY_STUDIO_DATASET || '',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Negocios (Skins)')
          .items([
            S.listItem()
              .title('Fast Food')
              .child(
                S.documentList()
                  .title('Productos Fast Food')
                  .filter('_type == "product" && businessType == "fast-food"')
              ),
            S.listItem()
              .title('Tech & Gadgets')
              .child(
                S.documentList()
                  .title('Productos Tech')
                  .filter('_type == "product" && businessType == "tech"')
              ),
            S.listItem()
              .title('Repostería')
              .child(
                S.documentList()
                  .title('Productos Repostería')
                  .filter('_type == "product" && businessType == "bakery"')
              ),
            S.divider(),
            // Mostrar cualquier otro tipo de documento que no sea "product"
            ...S.documentTypeListItems().filter(
              (item) => item.getId() !== 'product'
            ),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
