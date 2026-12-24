import { useEffect } from 'react'
import Page from '../components/Page'
import CopyCommand from '../components/CopyCommand'

const dockCommand = 'defaults write com.apple.dock autohide-time-modifier -int 0; killall Dock'
const promptCommand = "PROMPT='%F{green}%n %~$%f '"
const gitCommands = [
  'brew install git',
  'which git',
  'brew install gh',
  'gh auth login',
]
const brewUpdateCommands = [
  'brew update',
  'brew upgrade',
]
const toolCommands = [
  'brew install node',
  'brew install blackhole-2ch',
  'brew install yt-dlp',
  'brew install ffmpeg',
  'brew install qpdf',
]
const gitAliases = [
  "alias gs='git status'",
  "alias gb='git branch'",
]
const whisperInstallCommands = [
  'python3 -m venv ~/whisper-env',
  'source ~/whisper-env/bin/activate',
  'python -m pip install --upgrade pip',
  'python -m pip install -U openai-whisper',
]
const apps = [
  'Ableton', 'Audacity', 'Brave', 'Claude', 'Doppler Transfer', 'MuseScore (without MuseHub)', 'Pages', 'PDFgear',
  'QuickTime Player', 'TextEdit', 'Todoist', 'Typora', 'Visual Studio Code', 'VLC', 'Vuze',
  'WhatsApp',
]
// [group, [plugin, company, company's site][]]
const plugins = [
  ['software instruments', [
    ['Arturia V Collection', 'Arturia', 'https://www.arturia.com'],
    ['Granulizer 2', 'Inertia Sound Systems', 'https://www.inertiasoundsystems.com'],
    ['Keyscape', 'Spectrasonics', 'https://www.spectrasonics.net'],
    ['Omnisphere', 'Spectrasonics', 'https://www.spectrasonics.net'],
    ['Serum', 'Xfer Records', 'https://xferrecords.com'],
  ]],
  ['effects', [
    ['bx_solo', 'Brainworx', 'https://www.plugin-alliance.com/products/bx_solo'],
    ['Deelay', 'Sixth Sample', 'https://sixthsample.com'],
    ['Filterstep', 'Audiomodern', 'https://audiomodern.com'],
    ['Origin', 'Cymatics', 'https://cymatics.fm'],
  ]],
] as const

function SetupCode({ command, multiline = false }: { command: string, multiline?: boolean }) {
  return <div className={`setup-command${multiline ? ' multiline-command' : ''}`}><code>{command}</code><CopyCommand command={command} /></div>
}

// Back to the top, and back to the plain #mac-setup address, so that the section link last
// followed works again (following the same link twice changes nothing, so it wouldn't scroll).
function backToTop() {
  window.history.replaceState(null, '', '#mac-setup')
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function MacSetupModule() {
  useEffect(() => {
    const scrollToSection = () => {
      const [, section] = window.location.hash.split('/')
      if (section) window.requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' }))
    }

    scrollToSection()
    window.addEventListener('hashchange', scrollToSection)
    return () => window.removeEventListener('hashchange', scrollToSection)
  }, [])

  return (
    <Page className="setup-page" mainClassName="setup-content" footer="mac setup / 05">
      <nav className="setup-nav" aria-label="Mac setup sections">
        <a href="#mac-setup/mac">01 / mac</a>
        <a href="#mac-setup/textedit">02 / textedit & typora</a>
        <a href="#mac-setup/terminal">03 / terminal</a>
        <a href="#mac-setup/homebrew">04 / homebrew</a>
        <a href="#mac-setup/apps-and-plugins">05 / apps and plugins</a>
        <a href="#mac-setup/vs-code">06 / vs code</a>
        <a href="#mac-setup/whisper">07 / whisper</a>
        <a href="#mac-setup/python-scripts">08 / python scripts</a>
      </nav>

      <section className="setup-section" id="mac" aria-labelledby="preferences-title">
        <div className="setup-section-heading"><p>01 / mac</p><h2 id="preferences-title">System Preferences</h2></div>

        <article className="preference-group">
          <h3><span>A</span> Appearance</h3>
          <ol><li>Set <strong>Dark</strong> theme.</li><li>Set <strong>Show scroll bars</strong> to <strong>Always</strong>.</li></ol>
        </article>

        <article className="preference-group">
          <h3><span>B</span> Keyboard</h3>
          <ol>
            <li>In <strong>Keyboard Shortcuts</strong>, untick everything in every category except:
              <ul className="shortcut-list">
                <li><span>Mission Control / Show Desktop</span><kbd>⌘ 3</kbd></li>
                <li><span>Input Sources / Select the previous input source</span><kbd>⌃ Space</kbd></li>
                <li><span>Screenshots / Screenshot and recording options</span><kbd>⌘ ⇧ 3</kbd></li>
                <li><span>Spotlight / Show Spotlight Search</span><kbd>⌘ Space</kbd></li>
              </ul>
            </li>
            <li>In <strong>Input Sources</strong>, add English. It will appear as <strong>ABC</strong>.</li>
            <li>In <strong>Touch Bar Settings</strong>:
              <ul><li>Set <strong>Touch Bar Shows</strong> to <strong>Expanded Control Strip</strong>.</li><li>Choose <strong>Customize Control Strip</strong>: Keyboard brightness · nothing · Brightness · nothing · Volume.</li></ul>
            </li>
            <li>Set <strong>Press Fn</strong> (bottom-left key) to <strong>Do Nothing</strong>.</li>
            <li>Turn <strong>Auto-punctuation</strong> off.</li>
          </ol>
        </article>

        <article className="preference-group">
          <h3><span>C</span> Trackpad</h3>
          <ol><li>Disable everything except <strong>Secondary click</strong>, <strong>Scroll direction: Natural</strong>, and <strong>Zoom in or out</strong>.</li></ol>
        </article>

        <article className="preference-group">
          <h3><span>D</span> Desktop &amp; Dock</h3>
          <ol>
            <li>Set <strong>Position on screen</strong> to <strong>Left</strong>.</li>
            <li>Untick <strong>Show suggested and recent apps in Dock</strong>.</li>
            <li>Tick <strong>Automatically hide and show Dock</strong>.</li>
            <li>Scroll down and click Hot Corners. Remove Notes app from bottom right corner.</li>
            <li>Remove unwanted apps from the Dock.</li>
            <li>Run this for instant Dock animation:</li>
          </ol>
          <SetupCode command={dockCommand} />
        </article>

        <article className="preference-group">
          <h3><span>E</span> Other</h3>
          <ol>
            <li>For zooming with Control: <strong>Accessibility → Zoom</strong> → tick <strong>Use scroll gesture with modifier keys to zoom</strong>.</li>
            <li>Right-click desktop → <strong>Show View Options</strong> → set <strong>Sort By</strong> to <strong>Snap to Grid</strong>.</li>
            <li>Finder Preferences → General → set <strong>New Finder window shows</strong> to <strong>Documents</strong>, not Recents.</li>
            <li>Sound → Sound Effects → untick <strong>Play user interface sound effects</strong>.</li>
            <li>Spotlight → uncheck everything except <strong>Applications</strong> and <strong>Calculator</strong>.</li>
          </ol>
        </article>
      </section>

      <section className="setup-section" id="textedit" aria-labelledby="textedit-title">
        <div className="setup-section-heading"><p>02 / textedit</p><h2 id="textedit-title">TextEdit &amp; Typora</h2></div>
        <article className="preference-group">
          <ol>
            <li>In Preferences, set <strong>Use the format menu to choose settings for an open document</strong> to <strong>Plain text</strong>.</li>
            <li>Set the font to <strong>Menlo Regular 14</strong>.</li>
            <li>Untick every option at the bottom, including spell-checking options.</li>
            <li>In Typora: <strong>Preferences → Markdown → Syntax Support</strong> → tick <strong>Highlight</strong> (e.g: ==key==).</li>
          </ol>
        </article>
      </section>

      <section className="setup-section" id="terminal" aria-labelledby="terminal-title">
        <div className="setup-section-heading"><p>03 / terminal</p><h2 id="terminal-title">Terminal</h2></div>
        <article className="preference-group terminal-reading">
          <h3><span>1</span> What is a shell?</h3>
          <p>When you type a command such as <code>pwd</code> into Terminal, a shell reads and executes it. It is the command-line interface between you and the operating system.</p>
          <p>macOS includes several shells. Its default is <strong>zsh</strong> (Z shell); others include bash, sh, dash, csh, tcsh, and ksh. They live in the hidden <code>/bin</code> directory at the system root.</p>
        </article>
        <article className="preference-group terminal-reading">
          <h3><span>2</span> What is the PATH variable?</h3>
          <p><code>PATH</code> is an environment variable: a key-value pair that stores the directories containing executable commands. On a new Mac, it can look like this:</p>
          <code className="inline-code">/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin</code>
          <p>When you enter a command, the shell looks through these directories and runs the first matching executable. As you add tools such as Homebrew, Git, Node, and npm, their paths need to be available here too. Otherwise you would need to type full paths such as <code>/opt/homebrew/bin/brew install git</code>.</p>
        </article>
        <article className="preference-group terminal-reading">
          <h3><span>3</span> What are <code>.zprofile</code> and <code>.zshrc</code>?</h3>
          <p>These are zsh configuration files in your home directory, <code>/Users/jakubjenc</code>. Create them if they do not exist:</p>
          <SetupCode command="touch .zprofile" />
          <SetupCode command="touch .zshrc" />
          <p><code>.zprofile</code> is typically used to extend <code>PATH</code>. <code>.zshrc</code> is for the interactive Terminal experience: prompts, aliases, and plugins.</p>
        </article>
        <article className="preference-group terminal-reading">
          <h3><span>4</span> Customize the prompt</h3>
          <p>Open <code>.zshrc</code> and add this line. It makes the prompt green and displays the username and current directory.</p>
          <SetupCode command={promptCommand} />
        </article>
        <article className="preference-group terminal-reading">
          <h3><span>5</span> Terminal preferences</h3>
          <p>Open Terminal Preferences with <kbd>⌘ ,</kbd>. In Profiles → Text, set <strong>SF Mono Regular</strong> at <strong>14 pt</strong>. In the Keyboard tab, tick <strong>Use Option as Meta key</strong>.</p>
        </article>
      </section>

      <section className="setup-section" id="homebrew" aria-labelledby="homebrew-title">
        <div className="setup-section-heading"><p>04 / homebrew</p><h2 id="homebrew-title">Homebrew</h2></div>
        <article className="preference-group terminal-reading">
          <p>A package manager installs and manages software system-wide. A dependency manager handles libraries for one project. A runtime executes server-side code, and version control tracks code over time. Here, Homebrew manages system packages, npm handles project dependencies, Node.js is the JavaScript runtime, and Git provides version control.</p>
        </article>
        <article className="preference-group terminal-reading">
          <h3><span>1</span> Homebrew</h3>
          <p>Install Homebrew from its website using its Terminal command or the <code>.pkg</code> installer. Then add this to <code>.zprofile</code> so the shell finds <code>brew</code> every time Terminal opens:</p>
          <SetupCode command={'eval "$(/opt/homebrew/bin/brew shellenv)"'} />
          <p>Tools installed through Homebrew live in its directory, so you usually only need to configure PATH once.</p>
        </article>
        <article className="preference-group terminal-reading">
          <h3><span>2</span> Git &amp; GitHub CLI</h3>
          <p>Install Git, verify its path, then install and authenticate GitHub CLI.</p>
          {gitCommands.map((command) => <SetupCode command={command} key={command} />)}
        </article>
        <article className="preference-group terminal-reading">
          <h3><span>3</span> Keep Homebrew current</h3>
          {brewUpdateCommands.map((command) => <SetupCode command={command} key={command} />)}
        </article>
        <article className="preference-group terminal-reading">
          <h3><span>4</span> Other tools</h3>
          {toolCommands.map((command) => <SetupCode command={command} key={command} />)}
        </article>
      </section>

      <section className="setup-section" id="apps-and-plugins" aria-labelledby="apps-and-plugins-title">
        <div className="setup-section-heading"><p>05 / apps and plugins</p><h2 id="apps-and-plugins-title">Apps and plugins</h2></div>
        <article className="preference-group">
          <h3><span>1</span> Apps</h3>
          <ul className="app-chips">
            {apps.map((name) => <li key={name}>{name}</li>)}
          </ul>
        </article>
        <article className="preference-group">
          <h3><span>2</span> Plugins</h3>
          {plugins.map(([group, list]) => (
            <div className="plugin-group" key={group}>
              <p>{group}</p>
              <ul className="app-chips plugin-chips">
                {list.map(([name, company, url]) => (
                  <li key={name}><a href={url} target="_blank" rel="noreferrer">{name}<span>{company} ↗</span></a></li>
                ))}
              </ul>
            </div>
          ))}
          <p className="plugin-note">Worth exploring: puremagnetik, UAD, Unison</p>
        </article>
      </section>

      <section className="setup-section" id="vs-code" aria-labelledby="vs-code-title">
        <div className="setup-section-heading"><p>06 / vs code</p><h2 id="vs-code-title">VS Code</h2></div>
        <article className="preference-group terminal-reading">
          <h3><span>1</span> Toggle the Terminal</h3>
          <ol>
            <li>Press <kbd>⌘ K</kbd>, then <kbd>⌘ S</kbd> to open Keyboard Shortcuts.</li>
            <li>Search for <strong>View: Toggle Terminal</strong>.</li>
            <li>Double-click its Keybinding column, enter your shortcut, then press <kbd>Enter</kbd>.</li>
          </ol>
        </article>
        <article className="preference-group terminal-reading">
          <h3><span>2</span> Git aliases</h3>
          <p>Add these lines to <code>.zshrc</code> to create standalone aliases: <code>gs</code> for <code>git status</code> and <code>gb</code> for <code>git branch</code>.</p>
          {gitAliases.map((command) => <SetupCode command={command} key={command} />)}
          <p>Restart Terminal to load the new aliases.</p>
        </article>
      </section>

      <section className="setup-section" id="whisper" aria-labelledby="whisper-title">
        <div className="setup-section-heading"><p>07 / whisper</p><h2 id="whisper-title">Whisper</h2></div>
        <article className="preference-group terminal-reading">
          <p>Whisper is a free, open-source speech recognition software. After installing the tool and downloading a model, transcription can run offline.</p>
          <p>We install it in a dedicated Python virtual environment at <code>~/whisper-env</code>. This folder contains Whisper and its Python dependencies, keeping them separate from other Python projects. A virtual environment is not required by Whisper itself; it is the setup used here. FFmpeg, installed separately, reads the audio.</p>
          <p>The first time you use a particular model, Whisper downloads it to disk, normally in <code>~/.cache/whisper/</code> unless the cache location has been customized. Later runs reuse it. The medium model download is approximately 1.5 GB.</p>
        </article>
        <article className="preference-group terminal-reading">
          <h3><span>1</span> Check Python</h3>
          <p>Check that Python is installed:</p>
          <SetupCode command="python3 --version" />
        </article>
        <article className="preference-group terminal-reading">
          <h3><span>2</span> Install Whisper</h3>
          <p>With Homebrew installed, run these commands in order:</p>
          {whisperInstallCommands.map((command) => <SetupCode command={command} key={command} />)}
        </article>
        <article className="preference-group terminal-reading">
          <h3><span>3</span> Use Whisper</h3>
          <p>Activate the virtual environment:</p>
          <SetupCode command="source ~/whisper-env/bin/activate" />
          <p>Then transcribe an audio file:</p>
          <SetupCode multiline command={'whisper "/path/to/audio.mp3" --model medium --language English \\\n  --task transcribe --output_format txt --output_dir ~/Desktop --fp16 False'} />
          <p>When you are done, leave the virtual environment:</p>
          <SetupCode command="deactivate" />
        </article>
      </section>

      <section className="setup-section" id="python-scripts" aria-labelledby="python-scripts-title">
        <div className="setup-section-heading"><p>08 / python scripts</p><h2 id="python-scripts-title">Python Scripts</h2></div>
        <article className="preference-group terminal-reading">
          <h3><span>1</span> Pexeso Generator</h3>
          <p>After cloning the project, run these commands to set it up on a fresh Mac:</p>
          <SetupCode command="cd ~/gh/pexeso-generator" />
          <SetupCode multiline command={'python3 -m venv .venv\nsource .venv/bin/activate'} />
          <SetupCode command="python -m pip install -r requirements.txt" />
          <p>To use it:</p>
          <SetupCode multiline command={'cd ~/gh/pexeso-generator\nsource .venv/bin/activate\npython pexeso.py ~/Desktop/pics -o ~/Desktop/cards.pdf'} />
          <SetupCode command="deactivate" />
        </article>
      </section>

      <button type="button" className="back-to-top" onClick={backToTop}>back to top ↑</button>
    </Page>
  )
}

export default MacSetupModule
