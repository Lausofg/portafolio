export function Footer() {
  return (
    <footer className="border-t border-borderSoft bg-background py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} Laura Sofía Guerrero Ante. Crafted with clarity and care.</p>
        <p>Designed for elegant, human-centered digital experiences.</p>
      </div>
    </footer>
  );
}
