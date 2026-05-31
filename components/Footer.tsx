export default function Footer(){
  return (
    <footer className="border-t border-borderGray mt-12 bg-white">
      <div className="container mx-auto px-4 py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} Nathaniel — Built with Next.js
      </div>
    </footer>
  )
}
