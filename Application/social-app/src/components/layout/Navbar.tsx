import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Newspaper, User, MessageCircle, Menu } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getProfile } from "../../features/profile/apis/get-profile.api";
import { DecodeFunction } from "../../utilities/decode-fun";


export default function AppNavbar() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const { data: user } = useQuery({
    queryKey: ["profile", undefined],
    queryFn: () => getProfile(),
    select: (res) => res.data.user,
  });
  const userName = user?.name ?? "User"
  const tabs = [
    { to: "/feed", label: "Feed", icon: Newspaper },
    { to: `/profile/${DecodeFunction()}`, label: "Profile", icon: User },
    { to: "/notifications", label: "Notifications", icon: MessageCircle },
  ];


  const logout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userData");
    queryClient.clear();
    navigate("/", { replace: true });
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2">
        <Link to="/feed" className="flex items-center gap-3">
        <img src="/route.png" alt="Route Posts" className="h-10 w-10 rounded-xl" />          <span className="text-lg font-extrabold text-slate-900">Route Posts</span>
        </Link>

        <nav className="order-3 flex w-full justify-center gap-1 rounded-2xl border border-slate-200 bg-slate-50 p-1 md:order-none md:w-auto">
          {tabs.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${
                  isActive ? "bg-white text-blue-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1 pl-1 pr-3"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-teal-600 text-sm font-bold text-white">
              {userName.charAt(0).toUpperCase()}
            </span>
            <span className="text-sm font-semibold text-slate-700">{userName}</span>
            <Menu size={16} />
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-40 rounded-xl border border-slate-200 bg-white p-1 text-sm shadow-lg">
              <Link to={`/profile/${DecodeFunction()}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">
                Profile
              </Link>
              <button type="button" onClick={logout} className="block w-full rounded-lg px-3 py-2 text-left text-red-600 hover:bg-red-50">
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}