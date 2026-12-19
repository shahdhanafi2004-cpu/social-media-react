import { NavLink } from "react-router-dom";
import { Newspaper, FileText, Users, Bookmark } from "lucide-react";

const links = [
  { to: "/feed", label: "Feed", icon: Newspaper },
  { to: "/my-posts", label: "My Posts", icon: FileText },
  { to: "/community", label: "Community", icon: Users },
  { to: "/saved", label: "Saved", icon: Bookmark },
];

export default function SideBar() {
  return (
    <aside className="rounded-2xl bg-white p-3 shadow-sm">
      <nav className="flex gap-1 overflow-x-auto md:flex-col">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-700 hover:bg-slate-100"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}