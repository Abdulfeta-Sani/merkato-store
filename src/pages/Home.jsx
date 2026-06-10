import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <section className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 py-10 md:flex-row">
        <div className="flex-1">
          <h1 className="mb-4 text-4xl font-bold text-[#1f3864] md:text-5xl">
            Shop the Best Products
          </h1>
          <p className="mb-6 max-w-xl text-lg text-slate-700">
            Discover thousands of products delivered across Africa and the
            Middle East.
          </p>
          <Link
            to="/products"
            className="inline-block rounded-md bg-[#1f3864] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#e8b84b] hover:text-[#1f3864]"
          >
            Shop Now
          </Link>
        </div>

        <div className="flex-1">
          <img
            src="/images/banner.jpg"
            alt="Merkato Store shopping banner"
            className="w-full rounded-lg object-cover shadow-lg"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="mb-8 text-center text-3xl font-bold text-[#1f3864]">
          Featured Products
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <article className="overflow-hidden rounded-lg bg-white shadow-md transition-transform hover:-translate-y-1 hover:shadow-xl">
            <img
              src="/images/product1.jpg"
              alt="Wireless Headphones"
              className="h-56 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="mb-2 text-xl font-semibold text-[#1f3864]">
                Wireless Headphones
              </h3>
              <p className="mb-2 text-sm text-slate-600">
                Category: Electronics
              </p>
              <p className="mb-4 text-slate-700">
                High-quality sound with 20-hour battery life.
              </p>
              <p className="mb-4 font-bold text-[#e8b84b]">$45.00</p>
              <Link
                to="/products"
                className="inline-block rounded-md bg-[#1f3864] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#e8b84b] hover:text-[#1f3864]"
              >
                View Product
              </Link>
            </div>
          </article>

          <article className="overflow-hidden rounded-lg bg-white shadow-md transition-transform hover:-translate-y-1 hover:shadow-xl">
            <img
              src="/images/product2.jpg"
              alt="Cotton Summer Dress"
              className="h-56 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="mb-2 text-xl font-semibold text-[#1f3864]">
                Cotton Summer Dress
              </h3>
              <p className="mb-2 text-sm text-slate-600">Category: Clothing</p>
              <p className="mb-4 text-slate-700">
                Lightweight and breathable fabric, perfect for warm climates.
              </p>
              <p className="mb-4 font-bold text-[#e8b84b]">$28.00</p>
              <Link
                to="/products"
                className="inline-block rounded-md bg-[#1f3864] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#e8b84b] hover:text-[#1f3864]"
              >
                View Product
              </Link>
            </div>
          </article>

          <article className="overflow-hidden rounded-lg bg-white shadow-md transition-transform hover:-translate-y-1 hover:shadow-xl">
            <img
              src="/images/product3.jpg"
              alt="Ethiopian Organic Coffee"
              className="h-56 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="mb-2 text-xl font-semibold text-[#1f3864]">
                Ethiopian Organic Coffee
              </h3>
              <p className="mb-2 text-sm text-slate-600">
                Category: Food &amp; Beverage
              </p>
              <p className="mb-4 text-slate-700">
                Premium single-origin coffee from the highlands of Ethiopia.
              </p>
              <p className="mb-4 font-bold text-[#e8b84b]">$12.00</p>
              <Link
                to="/products"
                className="inline-block rounded-md bg-[#1f3864] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#e8b84b] hover:text-[#1f3864]"
              >
                View Product
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="mb-6 text-center text-3xl font-bold text-[#1f3864]">
          See What Merkato Store Offers
        </h2>

        <div className="mx-auto max-w-4xl overflow-hidden rounded-lg bg-white shadow-md">
          <video
            className="w-full"
            controls
            poster="/images/video-thumbnail.jpg"
          >
            <source src="/videos/promo.mp4" type="video/mp4" />
            Your browser does not support the video element.
          </video>

          <div className="p-4 text-center">
            <p className="text-slate-700">
              Merkato Store brings African and Middle Eastern products to your
              doorstep.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-bold text-[#1f3864]">
              About Merkato Store
            </h2>
            <p className="mb-4 text-slate-700">
              Merkato Store is a trusted online marketplace serving customers
              across Africa and the Middle East since 2020.
            </p>

            <h3 className="mb-3 text-xl font-semibold text-[#1f3864]">
              Why Shop With Us?
            </h3>
            <ul className="mb-6 list-disc space-y-2 pl-5 text-slate-700">
              <li>
                Wide variety of authentic local and international products
              </li>
              <li>Secure and fast delivery across 15+ countries</li>
              <li>24/7 customer support in English, Arabic, and Amharic</li>
              <li>Easy returns and buyer protection guarantee</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xl font-semibold text-[#1f3864]">
              How to Order
            </h3>
            <ol className="list-decimal space-y-2 pl-5 text-slate-700">
              <li>Browse products and click View Product</li>
              <li>Click Add to Cart on the product page</li>
              <li>Review your Cart and click Checkout</li>
              <li>Enter delivery details and confirm your order</li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
