function Footer() {
  return (
    <footer className="mt-8 bg-[#1f3864] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 md:grid-cols-2">
        <div>
          <h3 className="mb-3 text-lg font-semibold text-[#e8b84b]">
            Merkato Store
          </h3>
          <p className="text-sm text-slate-200">Addis Ababa, Ethiopia</p>
          <p className="text-sm text-slate-200">
            Email: info@merkato-store.com
          </p>
          <p className="text-sm text-slate-200">Phone: +251 900 000 000</p>
        </div>

        <div>
          <h3 className="mb-3 text-lg font-semibold text-[#e8b84b]">Find Us</h3>
          <iframe
            title="Merkato Store location"
            className="h-52 w-full rounded-lg border-0"
            loading="lazy"
            src="https://www.google.com/maps?q=Addis%20Ababa&output=embed"
          />
        </div>
      </div>

      <div className="border-t border-white/20 px-4 py-4 text-center text-sm text-slate-300">
        © {new Date().getFullYear()} Merkato Store. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
