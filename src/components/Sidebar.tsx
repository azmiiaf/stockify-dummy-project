import { NavLink } from "react-router";

const SideBar = () => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-neutral-800 text-white"
        : "text-neutral-400 hover:bg-neutral-900 hover:text-neutral-200"
    }`;

  return (
    <aside className="bg-neutral-950 text-neutral-100 md:fixed md:inset-y-0 md:left-0 md:flex md:w-56 md:flex-col md:px-4 md:py-6">
      <div className="flex items-center justify-between px-4 py-3 md:mb-8 md:px-2 md:py-0">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-100 text-sm font-bold text-neutral-950">
            S
          </div>
          <span className="text-base font-semibold tracking-tight text-white">
            Stockify
          </span>
        </div>

        <nav className="flex items-center gap-1 md:hidden">
          <NavLink to="/" end className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/products" end className={linkClass}>
            Products
          </NavLink>
          <NavLink to="/products/add" end className={linkClass}>
            Add
          </NavLink>
        </nav>
      </div>

      <nav className="hidden flex-col gap-1 md:flex">
        <NavLink to="/" end className={linkClass}>
          {({ isActive }) => (
            <>
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isActive ? "bg-indigo-500" : "bg-transparent"
                }`}
              />
              Dashboard
            </>
          )}
        </NavLink>
        <NavLink to="/products" end className={linkClass}>
          {({ isActive }) => (
            <>
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isActive ? "bg-indigo-500" : "bg-transparent"
                }`}
              />
              Products
            </>
          )}
        </NavLink>
        <NavLink to="/products/add" end className={linkClass}>
          {({ isActive }) => (
            <>
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isActive ? "bg-indigo-500" : "bg-transparent"
                }`}
              />
              Add Product
            </>
          )}
        </NavLink>
      </nav>
    </aside>
  );
};

export default SideBar;
