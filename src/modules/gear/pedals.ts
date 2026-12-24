import { filesOf } from './files'
import { sectionsOf, type Section } from './sections'

// The basic data about each pedal, shown in the gear table, which keeps this order and numbers
// the pedals by it. The pedal's manual goes in its folder, gear/<id>/, see sections.ts and files.ts.
export type Pedal = {
  id: string
  name: string
  type: string
  ad: 'analog' | 'digital'
  volts: string
  current: string
  polarity?: string
  bypass?: string
  presets: boolean
  midi: boolean
}

export const pedals: Pedal[] = [
  { id: 'eventide-pitchfactor', name: 'Eventide PitchFactor', type: 'pitch', ad: 'digital', volts: '9V', current: '500mA', polarity: 'positive', bypass: 'switchable', presets: true, midi: true },
  { id: 'ehx-pog2', name: 'EHX Pog2', type: 'pitch', ad: 'digital', volts: '9V', current: '180mA', polarity: 'negative', bypass: 'true bypass', presets: true, midi: false },
  { id: 'strymon-bigsky', name: 'Strymon BigSky', type: 'reverb', ad: 'digital', volts: '9V', current: '300mA', polarity: 'negative', bypass: 'switchable', presets: true, midi: true },
  { id: 'ehx-canyon', name: 'EHX Canyon', type: 'delay', ad: 'digital', volts: '9V', current: '150mA', polarity: 'negative', bypass: 'buffered', presets: false, midi: false },
  { id: 'ehx-memory-man-hazarai', name: 'EHX Memory Man with Hazarai', type: 'delay', ad: 'digital', volts: '9V', current: '200mA', polarity: 'negative', bypass: 'hard-wired', presets: true, midi: false },
  { id: 'boss-dm2w', name: 'Boss DM-2W', type: 'delay', ad: 'analog', volts: '9V', current: '35mA', polarity: 'negative', presets: false, midi: false },
  { id: 'boss-rv3', name: 'Boss RV-3', type: 'reverb', ad: 'digital', volts: '9V', current: '35mA', polarity: 'negative', presets: false, midi: false },
  { id: 'dod-boneshaker', name: 'DOD Boneshaker', type: 'distortion', ad: 'analog', volts: '9V', current: '20mA', polarity: 'negative', bypass: 'true bypass', presets: false, midi: false },
  { id: 'maxon-ad9pro', name: 'Maxon AD9Pro', type: 'delay', ad: 'analog', volts: '9V', current: '40mA', polarity: 'negative', presets: false, midi: false },
  { id: 'catalinbread-belle-epoch', name: 'Catalinbread Belle Epoch', type: 'delay', ad: 'analog', volts: '9/18V', current: '60mA', polarity: 'negative', bypass: 'switchable', presets: false, midi: false },
  { id: 'boss-ds2', name: 'Boss DS-2', type: 'distortion', ad: 'analog', volts: '9V', current: '15mA', polarity: 'negative', presets: false, midi: false },
  { id: 'digitech-whammy4', name: 'DigiTech Whammy 4', type: 'pitch', ad: 'digital', volts: '9VAC', current: '1300mA', presets: false, midi: true },
]

export const pedalHref = (pedal: Pedal, section?: Section) => `#gear/${pedal.id}${section ? `/${section.id}` : ''}`

// #gear/<id> is that pedal's page, showing its first section; #gear/<id>/<section> shows that
// section. Anything else under #gear is the table.
export function findPedal(hash: string) {
  const [, pedalId, sectionId] = hash.match(/^#gear\/([^/]+)(?:\/([^/]+))?$/) ?? []
  const pedal = pedals.find((entry) => entry.id === pedalId)
  if (!pedal) return undefined
  const sections = sectionsOf(pedal.id)
  return { pedal, sections, section: sections.find((entry) => entry.id === sectionId) ?? sections[0], files: filesOf(pedal.id) }
}
