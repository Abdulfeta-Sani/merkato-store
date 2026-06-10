import { NavLink } from "react-router-dom";

function Header() {
  const linkClass = ({ isActive }) =>
    `text-white font-semibold px-1 py-2 border-b-2 transition-colors duration-300 ${
      isActive
        ? "text-[#e8b84b] border-[#e8b84b]"
        : "border-transparent hover:text-[#e8b84b] hover:border-[#e8b84b]"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#1f3864] text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <div>
          <h1 className="text-2xl font-bold tracking-wide text-white">
            Merkato Store
          </h1>
          <p className="text-sm text-[#e8b84b]">Your local e-commerce shop</p>
        </div>

        <nav>
          <ul className="flex flex-wrap items-center gap-6">
            <li>
              <NavLink to="/" className={linkClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/products" className={linkClass}>
                Products
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={linkClass}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
