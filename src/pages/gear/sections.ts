// A pedal's manual sections are the markdown files in its folder, gear/<pedal id>/. The file
// name gives the order and the name: 02_the-basics.md is the second section, "the basics",
// at #gear/<pedal id>/the-basics.
export type Section = { id: string, title: string, text: string }

const texts = import.meta.glob<string>('./*/*.md', { query: '?raw', import: 'default', eager: true })

const byPedal = new Map<string, Section[]>()
for (const path of Object.keys(texts).sort()) {
  const [, pedalId, fileName] = path.match(/^\.\/([^/]+)\/\d+_(.+)\.md$/) ?? []
  if (!pedalId) continue
  const sections = byPedal.get(pedalId) ?? []
  sections.push({ id: fileName, title: fileName.replaceAll('-', ' '), text: texts[path] })
  byPedal.set(pedalId, sections)
}

export const sectionsOf = (pedalId: string) => byPedal.get(pedalId) ?? []
