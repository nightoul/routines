// A pedal's attached files (manuals, preset lists…) are whatever is in its folder's files/,
// gear/<pedal id>/files/. The build copies each one and gives it a working address; the pedal
// page lists them by file name, so bigsky-manual.pdf is shown as "bigsky manual".
export type PedalFile = { name: string, url: string }

const urls = import.meta.glob<string>('./*/files/*', { query: '?url', import: 'default', eager: true })

const byPedal = new Map<string, PedalFile[]>()
for (const path of Object.keys(urls).sort()) {
  const [, pedalId, fileName] = path.match(/^\.\/([^/]+)\/files\/(.+)$/) ?? []
  if (!pedalId) continue
  const files = byPedal.get(pedalId) ?? []
  files.push({ name: fileName.replace(/\.[^.]+$/, '').replaceAll('-', ' '), url: urls[path] })
  byPedal.set(pedalId, files)
}

export const filesOf = (pedalId: string) => byPedal.get(pedalId) ?? []
