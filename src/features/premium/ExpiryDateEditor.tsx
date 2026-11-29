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
  return <details className="rounded-[10px] bg-surface-2">
    <summary className="flex min-h-10 cursor-pointer list-none items-center px-3 text-[15px] font-semibold text-link [&::-webkit-details-marker]:hidden">Edit {name.toLowerCase()} sample date</summary>
    <form className="grid gap-2 px-3 pb-3" onSubmit={(event) => { event.preventDefault(); save(value || null) }}>
      <label className="field-label">Sample date for {name}<input className="field numeral" type="date" value={value} onChange={(event) => setValue(event.target.value)} /></label>
      <div className="grid grid-cols-2 gap-2"><button className="btn btn-sm btn-tinted" type="submit">Save date</button><button className="btn btn-sm" type="button" disabled={!date} onClick={() => save(null)}>Clear date</button></div>
      {error && <p role="alert" className="footnote font-semibold text-remove">{error}</p>}
    </form>
  </details>
}
