import type { Song } from '../tabs/song'
import { filesOf, foldersIn } from './files'

// The sheets page (#sheets). Its first section lists songs by artist: an entry here, and its files
// in artists/<artist>/<song>/, see files.ts.
const songs: Song[] = [
  { id: 'amanda-palmer/on-an-unknown-beach', title: 'On an Unknown Beach', artist: 'Amanda Palmer', album: 'Amanda Palmer Goes Down Under' },
  { id: 'beach-house/on-the-sea', title: 'On the Sea', artist: 'Beach House', album: 'Bloom' },
  { id: 'beach-house/real-love', title: 'Real Love', artist: 'Beach House', album: 'Teen Dream' },
  { id: 'beach-house/used-to-be', title: 'Used to Be', artist: 'Beach House', album: 'Teen Dream' },
  { id: 'bon-iver/wash', title: 'Wash', artist: 'Bon Iver', album: 'Bon Iver, Bon Iver' },
  { id: 'daniel-mp3/childhood', title: 'childhood', artist: 'daniel.mp3' },
  { id: 'decoder-ring/sommersault', title: 'Sommersault', artist: 'Decoder Ring', album: 'Somersault' },
  { id: 'elbow/scattered-black-and-whites', title: 'Scattered Black and Whites', artist: 'Elbow', album: 'Asleep in the Back' },
  { id: 'four-tet/unspoken', title: 'Unspoken', artist: 'Four Tet', album: 'Rounds' },
  { id: 'grouper/clearing', title: 'Clearing', artist: 'Grouper', album: 'Ruins' },
  { id: 'grouper/holding', title: 'Holding', artist: 'Grouper', album: 'Ruins' },
  { id: 'how-to-dress-well/cold-nites', title: 'Cold Nites', artist: 'How to Dress Well', album: 'Total Loss' },
  { id: 'jon-brion/eternal-sunshine', title: 'Eternal Sunshine', artist: 'Jon Brion', album: 'Eternal Sunshine of the Spotless Mind' },
  { id: 'jon-brion/phone-call', title: 'Phone Call', artist: 'Jon Brion' },
  { id: 'jon-hopkins/abandon-window', title: 'Abandon Window', artist: 'Jon Hopkins', album: 'Insides' },
  { id: 'jon-hopkins/autumn-hill', title: 'Autumn Hill', artist: 'Jon Hopkins', album: 'Insides' },
  { id: 'm83/beauties-can-die', title: 'Beauties Can Die', artist: 'M83', album: 'Dead Cities, Red Seas & Lost Ghosts' },
  { id: 'r-e-m/nightswimming', title: 'Nightswimming', artist: 'R.E.M.', album: 'Automatic for the People' },
  { id: 'r-e-m/perfect-circle', title: 'Perfect Circle', artist: 'R.E.M.', album: 'Murmur' },
  { id: 'radiohead/all-i-need', title: 'All I Need', artist: 'Radiohead', album: 'In Rainbows' },
  { id: 'radiohead/bloom', title: 'Bloom', artist: 'Radiohead', album: 'The King of Limbs' },
  { id: 'radiohead/codex', title: 'Codex', artist: 'Radiohead', album: 'The King of Limbs' },
  { id: 'radiohead/daydreaming', title: 'Daydreaming', artist: 'Radiohead', album: 'A Moon Shaped Pool' },
  { id: 'radiohead/everything-in-its-right-place', title: 'Everything In Its Right Place', artist: 'Radiohead', album: 'Kid A' },
  { id: 'radiohead/how-i-made-my-millions', title: 'How I Made My Millions', artist: 'Radiohead', album: 'No Surprises' },
  { id: 'radiohead/i-want-none-of-this', title: 'I Want None of This', artist: 'Radiohead' },
  { id: 'radiohead/last-flowers', title: 'Last Flowers', artist: 'Radiohead', album: 'In Rainbows disc 2' },
  { id: 'radiohead/like-spinning-plates', title: 'Like Spinning Plates', artist: 'Radiohead', album: 'Amnesiac' },
  { id: 'radiohead/pyramid-song', title: 'Pyramid Song', artist: 'Radiohead', album: 'Amnesiac' },
  { id: 'radiohead/sit-down-stand-up', title: 'Sit Down Stand Up', artist: 'Radiohead', album: 'Hail to the Thief' },
  { id: 'radiohead/true-love-waits', title: 'True Love Waits', artist: 'Radiohead', album: 'A Moon Shaped Pool' },
  { id: 'radiohead/videotape', title: 'Videotape', artist: 'Radiohead', album: 'In Rainbows' },
  { id: 'radiohead/we-suck-young-blood', title: 'We Suck Young Blood', artist: 'Radiohead', album: 'Hail to the Thief' },
  { id: 'sigur-ros/fjogur-piano', title: 'Fjogur Piano', artist: 'Sigur Rós', album: 'Valtari' },
  { id: 'sigur-ros/vaka', title: 'Vaka', artist: 'Sigur Rós', album: '( )' },
  { id: 'sufjan-stevens/blue-bucket-of-gold', title: 'Blue Bucket of Gold', artist: 'Sufjan Stevens', album: 'Carrie & Lowell' },
  { id: 'sufjan-stevens/concerning-ufo', title: 'Concerning UFO', artist: 'Sufjan Stevens', album: 'Illinois' },
  { id: 'sufjan-stevens/fourth-of-july', title: 'Fourth of July', artist: 'Sufjan Stevens', album: 'Carrie & Lowell' },
  { id: 'sufjan-stevens/john-my-beloved', title: 'John My Beloved', artist: 'Sufjan Stevens', album: 'Carrie & Lowell' },
  { id: 'sufjan-stevens/redford', title: 'Redford', artist: 'Sufjan Stevens', album: 'Michigan' },
  { id: 'the-national/fake-empire', title: 'Fake Empire', artist: 'The National', album: 'Boxer' },
  { id: 'the-notwist/consequence', title: 'Consequence', artist: 'The Notwist', album: 'Neon Golden' },
  { id: 'thom-yorke/cymbal-rush', title: 'Cymbal Rush', artist: 'Thom Yorke', album: 'The Eraser' },
  { id: 'thom-yorke/eraser', title: 'Eraser', artist: 'Thom Yorke', album: 'The Eraser' },
  { id: 'thom-yorke/ingenue', title: 'Ingenue', artist: 'Thom Yorke', album: 'Amok' },
  { id: 'u2/north-and-south-of-the-river', title: 'North and South of the River', artist: 'U2' },
  { id: 'u2/so-cruel', title: 'So Cruel', artist: 'U2', album: 'Achtung Baby' },
  { id: 'u2/the-first-time', title: 'The First Time', artist: 'U2', album: 'Zooropa' },
]

// Keys of the pieces that have no entry above, by folder: 'classical/<piece>': 'D minor'
const keys: Record<string, string> = {}

// The other sections need no entries: each folder in them with a file in it is listed by itself,
// under the name of its (first) file.
const fromFolders = (section: string): Song[] => foldersIn(section).map((id) => {
  const files = filesOf(id)
  return { id, title: files[0].name.replace(/\.[^.]+$/, ''), artist: '', key: keys[id], files }
})

export type Section = { id: string, songs: Song[], byArtist?: boolean, byKey?: boolean }

export const sections: Section[] = [
  { id: 'artists', songs: songs.map((song) => ({ ...song, files: filesOf(`artists/${song.id}`) })), byArtist: true, byKey: true },
  { id: 'classical', songs: fromFolders('classical'), byKey: true },
  { id: 'lidovky', songs: fromFolders('lidovky'), byKey: true },
  { id: 'etudy', songs: fromFolders('etudy') },
  { id: 'other', songs: fromFolders('other') },
]

// #sheets shows the first section, as does anything unknown
export const sectionHref = (section: Section) => section === sections[0] ? '#sheets' : `#sheets/${section.id}`
export const findSection = (hash: string) => sections.find((section) => sectionHref(section) === hash) ?? sections[0]
