import Page from '../components/Page'
import CopyCommand from '../components/CopyCommand'

type Command = { title: string, command: string }

const ytDlp: Command[] = [
  { title: 'Download audio', command: 'yt-dlp --cookies-from-browser brave -x --audio-format mp3 "VIDEO_URL"' },
  { title: 'Download video', command: 'yt-dlp --cookies-from-browser brave "VIDEO_URL"' },
  { title: 'Download video chunk', command: 'yt-dlp --cookies-from-browser brave --download-sections "*1:23-2:40" "VIDEO_URL"' },
]

const ffmpeg: Command[] = [
  { title: 'Trim', command: 'ffmpeg -ss 00:00:00 -to 00:00:30 -i input.mp4 -c copy output.mp4' },
  { title: 'Convert', command: 'ffmpeg -i input.webm output.mp4' },
]

const qpdf: Command[] = [
  { title: 'Split PDF', command: 'qpdf --empty --pages input.pdf 12-45 -- output.pdf' },
  { title: 'or', command: 'qpdf --empty --pages input.pdf 12,45 -- output.pdf' },
]

const whisper = [
  'source ~/whisper-env/bin/activate',
  'whisper ~/Desktop/Untitled.mp3 --model large-v3 --output_dir ~/Desktop',
  'deactivate',
]

// #commands shows yt-dlp, #commands/<id> the others
const sections = [
  { id: 'yt-dlp', href: '#commands', commands: ytDlp },
  { id: 'ffmpeg', href: '#commands/ffmpeg', commands: ffmpeg },
  { id: 'whisper', href: '#commands/whisper', commands: [] },
  { id: 'qpdf', href: '#commands/qpdf', commands: qpdf },
] as const

type CommandsSection = (typeof sections)[number]['id']

function CommandsPage({ section }: { section: CommandsSection }) {
  const current = sections.find((entry) => entry.id === section) ?? sections[0]

  return (
    // its pages are kept short enough not to scroll
    <Page className="command-page compact-page" mainClassName="command-content" footer={`commands / ${current.id}`}>
      <nav className="page-switch" aria-label="Tools">
        {sections.map((entry) => (
          <a key={entry.id} href={entry.href} aria-current={entry === current ? 'page' : undefined}>{entry.id}</a>
        ))}
      </nav>
      <div className="command-stack">
        {current.id === 'yt-dlp' && <p className="command-intro">Keep yt-dlp up to date by running <code>brew upgrade yt-dlp</code> regularly. <CopyCommand command="brew upgrade yt-dlp" inline /></p>}
        {current.commands.map(({ title, command }) => (
          <article className="command-item" key={title}>
            <div className="command-heading"><h2>{title}</h2><CopyCommand command={command} /></div>
            <code className="terminal-command">{command}</code>
          </article>
        ))}
        {current.id === 'whisper' && whisper.map((command) => (
          <article className="whisper-command" key={command}>
            <code className="terminal-command">{command}</code>
            <CopyCommand command={command} />
          </article>
        ))}
      </div>
    </Page>
  )
}

export default CommandsPage
