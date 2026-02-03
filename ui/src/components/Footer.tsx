export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Przemek Supeł. All rights reserved.
        </p>
        <p className="text-sm text-muted-foreground">
          Crafted with care
        </p>
      </div>
    </footer>
  )
}
