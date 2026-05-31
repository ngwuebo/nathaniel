export default function AboutPage(){
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">About Me</h2>
        <p className="text-muted mb-4">I'm a web developer and digital consultant focused on building modern, high-converting websites and web applications. I combine product-minded engineering with design-first implementation to help businesses grow.</p>

        <h3 className="font-semibold mt-6 mb-2">Skills</h3>
        <ul className="grid grid-cols-2 gap-2 text-sm text-muted">
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>TypeScript</li>
          <li>React</li>
          <li>Next.js</li>
          <li>Node.js</li>
          <li>Express</li>
          <li>PostgreSQL</li>
          <li>MongoDB</li>
          <li>Prisma</li>
          <li>Git / GitHub</li>
          <li>Figma</li>
          <li>VS Code</li>
        </ul>

        <h3 className="font-semibold mt-6 mb-2">Experience & Mission</h3>
        <p className="text-muted">I help founders and teams ship reliable web products, optimize conversion funnels, and establish strong technical foundations. My mission is to build products that are maintainable, accessible, and delightful to use.</p>
      </div>
    </section>
  )
}
