// src/features/auth/register/AuthHero.tsx
const stats = [
  { value: "2012", label: "Founded" },
  { value: "40K+", label: "Graduates" },
  { value: "50+", label: "Partner Companies" },
  { value: "5", label: "Branches" },
  { value: "20", label: "Diplomas Available" },
];

export default function AuthHero() {
  return (
    <div className="w-full">
      <h1 className="text-6xl font-extrabold text-blue-900 mb-4">Route Posts</h1>
      <p className="text-2xl text-slate-800 mb-8">
        Connect with friends and the world around you on Route Posts.
      </p>

      <div className="rounded-3xl border border-blue-200 bg-white/80 shadow-md p-6">
        <p className="text-sm font-bold tracking-widest text-blue-900 uppercase mb-2">
          About Route Academy
        </p>
        <h2 className="text-xl font-bold text-slate-900 mb-3">
          Egypt's Leading IT Training Center Since 2012
        </h2>
        <p className="text-slate-600 leading-7 mb-5">
          Route Academy is the premier IT training center in Egypt, established
          in 2012. We specialize in delivering high-quality training courses in
          programming, web development, and application development. We've
          identified the unique challenges people may face when learning new
          technology and made efforts to provide strategies to overcome them.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3"
            >
              <p className="text-lg font-bold text-blue-900">{s.value}</p>
              <p className="text-xs font-semibold uppercase text-slate-600">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}