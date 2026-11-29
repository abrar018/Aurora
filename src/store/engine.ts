import { catalogue, type ItemId } from '../data/catalogue.ts'
import { household, type MemberId } from '../data/household.ts'

export type ScanInput = {
  item: ItemId
  direction: 'add' | 'remove'
  confidence: 'high' | 'low'
  member: MemberId
  /** Reuse the same ID when delivering the same completed doorway pass. */
  scanId?: string
}
export type ScanEvent = Omit<ScanInput, 'scanId'> & {
  id: string
  timestamp: string
  status: 'applied' | 'pending' | 'dismissed'
  recognizedItem?: ItemId
  recognizedDirection?: ScanInput['direction']
}
export type DemoData = {
  inventory: Record<ItemId, number>
  events: ScanEvent[]
}

export function validateScan(input: ScanInput) {
  if (!catalogue.some((item) => item.id === input.item)
    || !household.members.some((member) => member.id === input.member)
    || !['add', 'remove'].includes(input.direction)
    || !['high', 'low'].includes(input.confidence)
    || (input.scanId !== undefined && !input.scanId.trim())) {
    throw new Error('Invalid simulated scan')
  }
}

function applyInventory(data: DemoData, item: ItemId, direction: ScanInput['direction']) {
  if (direction === 'remove' && data.inventory[item] === 0) {
    throw new Error('There are no items to remove. Dismiss this scan or choose another item.')
  }
  return { ...data.inventory, [item]: data.inventory[item] + (direction === 'add' ? 1 : -1) }
}

export function recordScan(data: DemoData, input: ScanInput, id: string, timestamp: string): DemoData {
  validateScan(input)
  if (data.events.some((event) => event.id === id)) return data
  const pending = input.confidence === 'low'
    || (input.direction === 'remove' && data.inventory[input.item] === 0)
  const event: ScanEvent = {
    id, timestamp, item: input.item, direction: input.direction,
    confidence: input.confidence, member: input.member,
    status: pending ? 'pending' : 'applied',
  }
  return {
    inventory: pending ? data.inventory : applyInventory(data, input.item, input.direction),
    events: [event, ...data.events],
  }
}

export function resolveScan(data: DemoData, id: string, item: ItemId | null, direction?: ScanInput['direction']): DemoData {
  const event = data.events.find((entry) => entry.id === id)
  if (!event || event.status !== 'pending') return data
  if (item !== null && !catalogue.some((entry) => entry.id === item)) throw new Error('Unknown grocery item')
  if (direction !== undefined && direction !== 'add' && direction !== 'remove') throw new Error('Unknown scan direction')
  const resolvedDirection = direction ?? event.direction
  const changed = item !== null && (item !== event.item || resolvedDirection !== event.direction)
  return {
    inventory: item === null ? data.inventory : applyInventory(data, item, resolvedDirection),
    events: data.events.map((entry) => entry.id === id
      ? { ...entry, item: item ?? entry.item, direction: item === null ? entry.direction : resolvedDirection,
          ...(changed ? { recognizedItem: entry.item, recognizedDirection: entry.direction } : {}),
          status: item === null ? 'dismissed' : 'applied' }
      : entry),
  }
}

/** Treat browser storage as untrusted; invalid snapshots fall back to seed data. */
export function isDemoData(value: unknown): value is DemoData {
  if (!value || typeof value !== 'object') return false
  const data = value as Partial<DemoData>
  if (!data.inventory || typeof data.inventory !== 'object' || Array.isArray(data.inventory) || !Array.isArray(data.events)) return false
  const inventory = data.inventory
  if (Object.keys(inventory).length !== catalogue.length) return false
  if (!catalogue.every(({ id }) => Number.isSafeInteger(inventory[id]) && inventory[id] >= 0)) return false
  const ids = new Set<string>()
  return data.events.every((event: unknown) => {
    if (!event || typeof event !== 'object') return false
    const entry = event as ScanEvent
    try { validateScan(entry) } catch { return false }
    if (entry.recognizedItem !== undefined && !catalogue.some((item) => item.id === entry.recognizedItem)) return false
    if (entry.recognizedDirection !== undefined && !['add', 'remove'].includes(entry.recognizedDirection)) return false
    if (typeof entry.id !== 'string' || !entry.id || ids.has(entry.id)
      || typeof entry.timestamp !== 'string' || !Number.isFinite(Date.parse(entry.timestamp))
      || !['applied', 'pending', 'dismissed'].includes(entry.status)) return false
    ids.add(entry.id)
    return true
  })
}
