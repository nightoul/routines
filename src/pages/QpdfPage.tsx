import Page from '../components/Page'
import CopyCommand from '../components/CopyCommand'

const splitCommands = [
  {
    label: 'Split PDF',
    command: 'qpdf --empty --pages input.pdf 12-45 -- output.pdf',
  },
  {
    label: 'or',
    command: 'qpdf --empty --pages input.pdf 12,45 -- output.pdf',
  },
]

function QpdfPage() {
  return (
    <Page className="command-page compact-page" mainClassName="command-content" footer="qpdf / 04">
      <div className="command-stack qpdf-stack">
        {splitCommands.map(({ label, command }) => (
          <article className="command-item" key={command}>
            <div className="command-heading"><h2>{label}</h2><CopyCommand command={command} /></div>
            <code className="terminal-command">{command}</code>
          </article>
        ))}
      </div>
    </Page>
  )
}

export default QpdfPage
