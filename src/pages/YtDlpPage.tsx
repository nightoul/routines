import Page from '../components/Page'
import CopyCommand from '../components/CopyCommand'

const commands = [
  { title: 'Download audio', command: 'yt-dlp --cookies-from-browser brave -x --audio-format mp3 "VIDEO_URL"' },
  { title: 'Download video', command: 'yt-dlp --cookies-from-browser brave "VIDEO_URL"' },
  { title: 'Download video chunk', command: 'yt-dlp --cookies-from-browser brave --download-sections "*1:23-2:40" "VIDEO_URL"' },
]

function YtDlpPage() {
  return (
    <Page className="command-page compact-page yt-dlp-page" mainClassName="command-content" footer="yt-dlp / 02">
      <div className="command-stack">
        <p className="command-intro">Keep yt-dlp up to date by running <code>brew upgrade yt-dlp</code> regularly. <CopyCommand command="brew upgrade yt-dlp" inline /></p>
        {commands.map(({ title, command }) => (
          <article className="command-item" key={title}>
            <div className="command-heading"><h2>{title}</h2><CopyCommand command={command} /></div>
            <code className="terminal-command">{command}</code>
          </article>
        ))}
      </div>
    </Page>
  )
}

export default YtDlpPage
