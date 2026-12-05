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

// #yt-dlp-ffmpeg shows yt-dlp, #yt-dlp-ffmpeg/ffmpeg shows ffmpeg
const sections = [
  { id: 'yt-dlp', href: '#yt-dlp-ffmpeg', commands: ytDlp },
  { id: 'ffmpeg', href: '#yt-dlp-ffmpeg/ffmpeg', commands: ffmpeg },
] as const

export type YtDlpFfmpegSection = (typeof sections)[number]['id']

function YtDlpFfmpegPage({ section }: { section: YtDlpFfmpegSection }) {
  const current = sections.find((entry) => entry.id === section) ?? sections[0]

  return (
    <Page className="command-page yt-dlp-page" mainClassName="command-content" footer="yt-dlp & ffmpeg / 02">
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
      </div>
    </Page>
  )
}

export default YtDlpFfmpegPage
