import { NavLink, Outlet } from "react-router-dom";
import { UserRound, KeyRound } from "lucide-react";

export function MemberLayout() {
  const item = "flex items-center gap-3 rounded-lg px-4 py-3 font-medium transition-colors ";
  return <main className="min-h-[70vh] bg-[#F9F8F6] px-4 py-8 text-[#26231E] sm:px-8 xl:px-[120px] xl:py-14">
    <div className="mx-auto max-w-6xl">
      <h1 className="mb-6 text-2xl font-semibold sm:text-3xl">Member Management</h1>
      <div className="grid gap-6 md:grid-cols-[230px_1fr]">
        <aside className="h-fit rounded-xl border border-[#DAD6D1] bg-white p-3">
          <nav aria-label="Member management" className="flex flex-col gap-1">
            {[["/profile", "Profile", UserRound], ["/reset-password", "Reset password", KeyRound]].map(([path, label, Icon]) =>
              <NavLink key={path} to={path} className={({ isActive }) => item + (isActive ? "bg-[#26231E] text-white" : "text-[#43403B] hover:bg-[#EFEEEB]")}><Icon size={19} />{label}</NavLink>
            )}
          </nav>
        </aside>
        <div className="min-w-0 rounded-xl border border-[#DAD6D1] bg-white p-5 sm:p-8"><Outlet /></div>
      </div>
    </div>
  </main>;
}

