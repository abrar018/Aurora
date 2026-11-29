import { useState } from 'react'
import { findItem, type ItemId } from '../../data/catalogue'
import { usePremium } from '../../store/premium'

export function ExpiryDateEditor({ item, date, onSaved }: { item: ItemId; date: string | null; onSaved: (message: string) => void }) {
  const [value, setValue] = useState(date ?? '')
  const [error, setError] = useState('')
  const setDate = usePremium((state) => state.setAlertDate)
  const name = findItem(item).name
  function save(next: string | null) {
    try {
      setDate(item, next)
      setValue(next ?? '')
      setError('')
      onSaved(`${name} sample date ${next ? 'saved' : 'cleared'}. Inventory counts unchanged.`)
    } catch (problem) { setError(problem instanceof Error ? problem.message : 'Unable to save this sample date.') }
  }
  return <details className="mt-3 rounded-xl border border-border px-3"><summary className="cursor-pointer text-sm font-semibold">Edit {name.toLowerCase()} sample date</summary>
    <form className="mt-2 mb-4" onSubmit={(event) => { event.preventDefault(); save(value || null) }}>
      <label>Sample date for {name}<input type="date" value={value} onChange={(event) => setValue(event.target.value)} /></label>
      <div className="grid grid-cols-2 gap-2"><button type="submit">Save date</button><button type="button" disabled={!date} onClick={() => save(null)}>Clear date</button></div>
      {error && <p role="alert" className="text-sm">{error}</p>}
    </form>
  </details>
}
