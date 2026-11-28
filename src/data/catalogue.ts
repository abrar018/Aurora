export const catalogue = [
  { id: 'milk', name: 'Milk', category: 'Dairy', unit: 'carton' },
  { id: 'eggs', name: 'Eggs', category: 'Dairy', unit: 'carton' },
  { id: 'spinach', name: 'Spinach', category: 'Produce', unit: 'bag' },
  { id: 'apples', name: 'Apples', category: 'Produce', unit: 'item' },
  { id: 'yogurt', name: 'Yogurt', category: 'Dairy', unit: 'container' },
  { id: 'carrots', name: 'Carrots', category: 'Produce', unit: 'bag' },
] as const

export type ItemId = typeof catalogue[number]['id']
export const findItem = (id: ItemId) => catalogue.find((item) => item.id === id)!
