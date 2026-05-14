// schemas/product.ts

export default {
  name: 'product',
  type: 'document',
  title: 'Productos',
  fields: [
    { 
      name: 'businessType', 
      type: 'string', 
      title: 'Tipo de Negocio', 
      description: 'El tipo de negocio al que pertenece este producto (Skin)',
      options: { list: [
        { title: 'Fast Food', value: 'fast-food' },
        { title: 'Tech & Gadgets', value: 'tech' },
        { title: 'Repostería', value: 'bakery' }
      ]},
      validation: (Rule: any) => Rule.required()
    },
    { 
      name: 'sku', 
      type: 'string', 
      title: 'Código Corto (SKU)', 
      description: 'Código para el inventario. Ej: HAM-01, LAP-01, PAS-01' 
    },
    { name: 'name', type: 'string', title: 'Nombre del Producto' },
    { name: 'price', type: 'number', title: 'Precio' },
    { name: 'image', type: 'image', title: 'Imagen', options: { hotspot: true } },
    { name: 'description', type: 'text', title: 'Ingredientes/Descripción (lo que sale en el desplegable)' },
    { 
      name: 'category', 
      type: 'string', 
      title: 'Categoría', 
      description: 'Categoría libre (Ej: Hamburguesas, Laptops, Pasteles)'
    }
  ]
}