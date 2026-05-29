import { FiBell, FiSearch, FiUser } from 'react-icons/fi';

export default function Header({ user }) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-peach shadow-sm">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative w-72">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-graphite/60" />
            <input
              type="text"
              placeholder="Search inventory..."
              className="input-field pl-10 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 text-graphite/70 hover:text-rust hover:bg-rust-light rounded-lg transition-all">
            <FiBell className="text-xl" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rust rounded-full"></span>
          </button>

          <div className="flex items-center gap-3 pl-4 border-l border-peach">
            <div className="w-9 h-9 bg-rust rounded-full flex items-center justify-center text-white text-sm font-semibold">
              {user?.fullName ? user.fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'U'}
            </div>
            <div className="text-sm">
              <p className="font-semibold text-ink leading-tight">{user?.fullName || 'User'}</p>
              <p className="text-xs text-graphite/60 capitalize">{user?.role || 'User'}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
