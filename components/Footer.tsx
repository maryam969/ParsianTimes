export default function Footer() {
  return (
    <footer className="mt-24 border-t hairline">
      <div className="h-3 bg-tile-repeat bg-repeat opacity-60" />
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 grid md:grid-cols-3 gap-8 text-sm text-parchment/70">
        <div>
          <div className="font-display text-xl text-parchment mb-2">
            Parsian <span className="text-gold italic">Times</span>
          </div>
          <p className="max-w-xs">
            Objects drawn from Persian history — carried into daily life.
          </p>
        </div>
        <div>
          <div className="uppercase tracking-[0.2em] text-xs text-goldDim mb-3">Shop</div>
          <ul className="space-y-2">
            <li><a href="/shop" className="hover:text-gold transition-colors">Full Collection</a></li>
          </ul>
        </div>
        <div>
          <div className="uppercase tracking-[0.2em] text-xs text-goldDim mb-3">Follow</div>
          <ul className="space-y-2">
            <li><a href="https://instagram.com" className="hover:text-gold transition-colors">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-parchment/40 pb-8">
        © {new Date().getFullYear()} Parsian Times. All rights reserved.
      </div>
    </footer>
  );
}
