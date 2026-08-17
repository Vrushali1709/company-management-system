import {
  Menu,
  Bell,
  Search,
  UserCircle,
} from "lucide-react";

const Navbar = ({ setMobileOpen }) => {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">

      {/* Left */}
      <div className="flex items-center gap-3">

        <button
          onClick={() => setMobileOpen(true)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className="lg:hidden">
          <h1 className="text-sm font-bold text-slate-900">
            Company Management
          </h1>
        </div>

      </div>

      {/* Right */}
      <div className="flex items-center gap-2 sm:gap-4">

        {/* Search */}
        <div className="hidden items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
          <Search
            size={17}
            className="text-slate-400"
          />

          <input
            type="text"
            placeholder="Search..."
            className="ml-2 w-36 bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Notification */}
        <button
          type="button"
          className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100"
        >
          <Bell size={20} />

          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* User */}
        <div className="flex items-center gap-2 border-l border-slate-200 pl-3 sm:pl-4">

          <UserCircle
            size={34}
            className="text-slate-400"
          />

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Admin
            </p>

            <p className="text-xs text-slate-400">
              Administrator
            </p>
          </div>

        </div>

      </div>

    </header>
  );
};

export default Navbar;