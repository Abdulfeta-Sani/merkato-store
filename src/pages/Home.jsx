function Home() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 py-10 md:flex-row">
      <div className="flex-1">
        <h1 className="mb-4 text-4xl font-bold text-[#1f3864] md:text-5xl">
          Shop the Best Products
        </h1>
        <p className="mb-6 max-w-xl text-lg text-slate-700">
          Discover thousands of products delivered across Africa and the Middle
          East.
        </p>
        <a
          href="/products"
          className="inline-block rounded-md bg-[#1f3864] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#e8b84b] hover:text-[#1f3864]"
        >
          Shop Now
        </a>
      </div>

      <div className="flex-1">
        <img
          src="/images/banner.jpg"
          alt="Merkato Store shopping banner"
          className="w-full rounded-lg object-cover shadow-lg"
        />
      </div>
    </section>
  );
}

export default Home;
