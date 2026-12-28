function Footer() {
  return (
    <footer className="border-t border-brand-blush bg-brand-ivory px-6 py-10">
      <div className="mx-auto max-w-7xl text-center">

        <h2 className="font-display text-xl text-brand-burgundy">
          YAMIELLE
        </h2>

        <p className="mt-2 text-sm text-brand-muted">
          Handmade with Love
        </p>

        <p className="mt-6 text-xs text-brand-muted">
          © {new Date().getFullYear()} YAMIELLE.
          All rights reserved.
        </p>

      </div>
    </footer>
  )
}

export default Footer