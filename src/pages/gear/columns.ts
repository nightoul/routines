import { pedals, type Pedal } from './pedals'

const yesNo = (value: boolean) => (value ? 'yes' : 'no')
export const twoDigits = (count: number) => String(count).padStart(2, '0')

export type Column = { id: string, label: string, value: (pedal: Pedal) => string | undefined, filter?: boolean }

// The gear table's columns. Those with a filter get a dropdown of their values above them.
export const columns: Column[] = [
  { id: 'number', label: '#', value: (pedal) => twoDigits(pedals.indexOf(pedal) + 1) },
  { id: 'name', label: 'name', value: (pedal) => pedal.name },
  { id: 'type', label: 'type', value: (pedal) => pedal.type, filter: true },
  { id: 'ad', label: 'a/d', value: (pedal) => pedal.ad, filter: true },
  { id: 'volts', label: 'volts', value: (pedal) => pedal.volts, filter: true },
  { id: 'current', label: 'current', value: (pedal) => pedal.current },
  { id: 'polarity', label: 'polarity', value: (pedal) => pedal.polarity, filter: true },
  { id: 'bypass', label: 'bypass', value: (pedal) => pedal.bypass, filter: true },
  { id: 'presets', label: 'presets', value: (pedal) => yesNo(pedal.presets), filter: true },
  { id: 'midi', label: 'midi', value: (pedal) => yesNo(pedal.midi), filter: true },
]
