export const catalogue = [
  { id: 'milk', name: 'Milk', category: 'Dairy', unit: 'carton', symbol: '🥛' },
  { id: 'eggs', name: 'Eggs', category: 'Dairy', unit: 'carton', symbol: '🥚' },
  { id: 'spinach', name: 'Spinach', category: 'Produce', unit: 'bag', symbol: '🥬' },
  { id: 'apples', name: 'Apples', category: 'Produce', unit: 'item', symbol: '🍎' },
  { id: 'yogurt', name: 'Yogurt', category: 'Dairy', unit: 'container', symbol: '🥣' },
  { id: 'carrots', name: 'Carrots', category: 'Produce', unit: 'bag', symbol: '🥕' },
] as const

export type ItemId = typeof catalogue[number]['id']
export const findItem = (id: ItemId) => catalogue.find((item) => item.id === id)!
export const categories = [...new Set(catalogue.map((item) => item.category))]
export function quantityLabel(id: ItemId, count: number) {
  return `${count} ${findItem(id).unit}${count === 1 ? '' : 's'}`
}
