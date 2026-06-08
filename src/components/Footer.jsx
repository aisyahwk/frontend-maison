function Footer() {
  return (
    <footer className="mt-20 bg-[#1f313b] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-8 py-14 md:grid-cols-4">
        <div>
          <h1 className="text-2xl font-semibold">Maison Aiss</h1>
            <p className="mt-5 text-sm leading-relaxed text-gray-300">Elevating everyday moments through the timeless art of cooking and baking.</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">Quick Links</h2>
            <div className="mt-5 space-y-3 text-sm text-gray-300">
              <p>Shop All</p>
              <p>Gift Cards</p>
              <p>Subscriptions</p>
            </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">Support</h2>
            <div className="mt-5 space-y-3 text-sm text-gray-300">
              <p>Contact Us</p>
              <p>Shipping Policy</p>
              <p>Privacy Policy</p>
            </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">Visit Us</h2>
            <div className="mt-5 space-y-3 text-sm text-gray-300">
              <p>Maison Aiss Shop</p>
              <p>Mon-Sat 9AM - 6PM</p>
              <p>+62 123 4567 8910</p>
            </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm text-gray-400">
        © 2026 Maison Aiss.
      </div>
    </footer>
  );
}

export default Footer;