import { PRIMARY_NAV, EXPLORE_NAV } from "../constant/homePageConst";

export default function SideBar({ activeNav, setActiveNav }) {
  return (
    <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-56 shrink-0 overflow-y-auto bg-white px-3 py-2 md:block">
      <nav className="space-y-1">
        {PRIMARY_NAV.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.label;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setActiveNav(item.label)}
              className={`flex w-full items-center gap-5 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? "bg-neutral-100 font-semibold text-neutral-900"
                  : "font-normal text-neutral-800 hover:bg-neutral-100"
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <hr className="my-3 border-neutral-200" />

      <div>
        <h2 className="mb-1 px-3 py-1.5 text-sm font-semibold text-neutral-900">
          Explore
        </h2>
        <nav className="space-y-1">
          {EXPLORE_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setActiveNav(item.label)}
                className={`flex w-full items-center gap-5 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? "bg-neutral-100 font-semibold text-neutral-900"
                    : "font-normal text-neutral-800 hover:bg-neutral-100"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
