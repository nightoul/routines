import type { ReactNode } from 'react'

// The frame every page except the homepage shares: brand link, content, footer label.
function Page({ className, mainClassName, footer, children }: { className: string, mainClassName: string, footer: ReactNode, children?: ReactNode }) {
  return (
    <div className={`site ${className}`}>
      <header><a className="brand" href="#">routines</a></header>
      <main className={mainClassName}>{children}</main>
      <footer><span>{footer}</span></footer>
    </div>
  )
}

export default Page
