import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

const sidebarItems = [
  { icon: "🏠", label: "Home", active: true },
  { icon: "🎬", label: "Shorts" },
  { icon: "📺", label: "Subscriptions" },
];

const libraryItems = [
  { icon: "📜", label: "History" },
  { icon: "📁", label: "Playlists" },
  { icon: "🎥", label: "Your videos" },
  { icon: "⏰", label: "Watch later" },
  { icon: "👍", label: "Liked videos" },
];

const subscriptionItems = [
  { icon: "🎭", label: "The Viral Fever" },
  { icon: "🎵", label: "Zee Music" },
  { icon: "📺", label: "T-Series" },
];

const Sidebar = () => {
  const isMenuOpen = useSelector((state: RootState) => state.app.isMenuOpen);

  if (!isMenuOpen) return null;

  return (
    <aside className="w-[200px] h-[calc(100vh-57px)] overflow-y-auto bg-background border-r border-border">
      <nav className="p-2">
        {/* Main Navigation */}
        <ul className="space-y-1">
          {sidebarItems.map((item) => (
            <li key={item.label}>
              <button
                className={`sidebar-item w-full text-left ${item.active ? "sidebar-item-active" : ""}`}
              >
                <span>{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <hr className="my-3 border-border" />

        {/* Library Section */}
        <div>
          <h3 className="px-3 py-2 text-sm font-semibold flex items-center gap-1">
            You <span className="text-xs">›</span>
          </h3>
          <ul className="space-y-1">
            {libraryItems.map((item) => (
              <li key={item.label}>
                <button className="sidebar-item w-full text-left">
                  <span>{item.icon}</span>
                  <span className="text-sm">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <hr className="my-3 border-border" />

        {/* Subscriptions Section */}
        <div>
          <h3 className="px-3 py-2 text-sm font-semibold flex items-center gap-1">
            Subscriptions <span className="text-xs">›</span>
          </h3>
          <ul className="space-y-1">
            {subscriptionItems.map((item) => (
              <li key={item.label}>
                <button className="sidebar-item w-full text-left">
                  <span>{item.icon}</span>
                  <span className="text-sm">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
