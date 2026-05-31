import Link from 'next/link'

export default function Header(){
  return (
    <header className="border-b border-borderGray bg-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg">Nathaniel Dev</Link>
        <nav className="space-x-4 text-sm text-muted">
          <Link href="#services">Services</Link>
          <Link href="#portfolio">Portfolio</Link>
          <Link href="#blog">Blog</Link>
          <Link href="#contact" className="text-sky font-medium">Contact</Link>
        </nav>
      </div>
    </header>
  )
}
