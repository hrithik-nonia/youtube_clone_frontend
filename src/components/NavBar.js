import {
  Menu,
  Search,
  Mic,
  Video,
  Bell,
  UserCircle,
  User,
  Play,
} from "lucide-react";

export default function NavBar({
  searchQuery,
  setSearchQuery,
  setSidebarOpen,
  setShowAuthForms,
}) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between bg-white px-4">
      {/* Left: Menu + Brand */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => setSidebarOpen((prev) => !prev)}
          aria-label="Toggle sidebar"
          className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-800 hover:bg-neutral-100"
        >
          <Menu className="h-5 w-5" />
        </button>

        <a href="#" className="flex items-center gap-1.5">
          <span className="flex h-6 w-8 items-center justify-center rounded-md bg-red-600 text-white">
            <Play className="h-3.5 w-3.5 fill-current" />
          </span>
          <span className="text-lg font-bold tracking-tight text-neutral-900">
            StreamTube
          </span>
        </a>
      </div>

      {/* Center: Search + Mic */}
      <div className="mx-4 flex max-w-xl flex-1 items-center gap-3">
        <div className="flex flex-1 items-center overflow-hidden rounded-full border border-neutral-300 bg-white focus-within:border-blue-500">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search"
            className="h-10 w-full bg-transparent px-4 text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none"
          />
          <button
            type="button"
            aria-label="Search"
            className="flex h-10 w-16 items-center justify-center border-l border-neutral-300 bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
          >
            <Search className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          aria-label="Voice search"
          className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-800 hover:bg-neutral-200 sm:flex"
        >
          <Mic className="h-4 w-4" />
        </button>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Create video"
          className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-800 hover:bg-neutral-100"
        >
          <Video className="h-5 w-5" />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-800 hover:bg-neutral-100"
        >
          <Bell className="h-5 w-5" />
        </button>

        <button
          type="button"
          className="hidden items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 sm:flex cursor-pointer"
          onClick={() => setShowAuthForms(true)}
        >
          <UserCircle className="h-5 w-5" />
          <span>Sign In</span>
        </button>

        <button
          type="button"
          aria-label="Account"
          className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-red-800 text-white"
        >
          <User className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
