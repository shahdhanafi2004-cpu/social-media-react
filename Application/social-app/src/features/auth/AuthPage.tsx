import { useState } from "react";
import AuthHero from "./AuthHero";
import RegisterCom from "./register/RegisterCom";
import Login from "./login/Login";

type Tab = "login" | "register";

export default function AuthPage() {
  const [tab, setTab] = useState<Tab>("login");

 return (
  <div className="w-full min-h-screen flex items-center bg-slate-100 py-10">
    <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
      {/* الـ hero */}
      <div className="md:col-span-7">
        <AuthHero />
      </div>

      {/* الـ toggle + الـ form */}
      <div className="md:col-span-5 w-full max-w-md mx-auto md:mx-0">
        <div className="rounded-xl border border-slate-400 p-2 mb-6">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">
            {(["login", "register"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`py-2 rounded-md font-semibold capitalize transition ${
                  tab === t
                    ? "bg-white text-slate-900 shadow"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {tab === "login" ? (
          <Login />
        ) : (
          <RegisterCom onSuccess={() => setTab("login")} />
        )}
      </div>
    </div>
  </div>
);
}