import Page from '../components/Page'
import CopyCommand from '../components/CopyCommand'

const commands = [
  'source ~/whisper-env/bin/activate',
  'whisper ~/Desktop/Untitled.mp3 --model large-v3 --output_dir ~/Desktop',
  'deactivate',
]

function WhisperPage() {
  return (
    <Page className="command-page compact-page" mainClassName="command-content" footer="whisper / 03">
      <div className="command-stack whisper-stack">
        {commands.map((command) => (
          <article className="whisper-command" key={command}>
            <code className="terminal-command">{command}</code>
            <CopyCommand command={command} />
          </article>
        ))}
      </div>
    </Page>
  )
}

export default WhisperPage
