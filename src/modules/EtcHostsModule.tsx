import Page from '../components/Page'
import CopyCommand from '../components/CopyCommand'

const commands = {
  open: 'sudo nano /etc/hosts',
  hosts: '127.0.0.1 instagram.com\n127.0.0.1 www.instagram.com',
  flush: 'sudo dscacheutil -flushcache\nsudo killall -HUP mDNSResponder',
}

function CommandBlock({ command }: { command: string }) {
  return <div className="hosts-command"><code>{command}</code><CopyCommand command={command} /></div>
}

function EtcHostsModule() {
  return (
    <Page className="command-page compact-page" mainClassName="command-content hosts-content" footer="etc / hosts / 06">
      <section className="hosts-group" aria-label="Instagram hosts file instructions">
        <ol><li>Open the hosts file:</li></ol>
        <CommandBlock command={commands.open} />
        <ol start={2}><li>To block Instagram, add these lines:</li></ol>
        <CommandBlock command={commands.hosts} />
        <ol start={3}><li>To unblock it later, remove those two lines.</li><li>Save with <kbd>Ctrl + O</kbd>, press <kbd>Enter</kbd>, then exit with <kbd>Ctrl + X</kbd>.</li><li>Flush the DNS cache:</li></ol>
        <CommandBlock command={commands.flush} />
      </section>
    </Page>
  )
}

export default EtcHostsModule
