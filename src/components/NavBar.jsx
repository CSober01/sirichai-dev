import { useState } from "react";
import { Bell, Menu, UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.svg";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { buttonVariants } from "@/components/ui/button";

export function NavBar({ profile, memberVisible, onLogout }) {
  const [unread, setUnread] = useState(true);
  const navigate = useNavigate();
  const links = [["/profile", "Profile"], ["/reset-password", "Reset password"], ["/admin", "Admin panel"]];
  const avatar = profile.avatar ? <img src={profile.avatar} alt="" className="size-9 rounded-full object-cover" /> : <span className="grid size-9 place-items-center rounded-full bg-[#EFEEEB]"><UserRound size={20} /></span>;
  const menuItems = <>
    {links.map(([path, label]) => <DropdownMenuItem key={path} render={<Link to={path} />}>{label}</DropdownMenuItem>)}
    <DropdownMenuItem onClick={() => { onLogout(); navigate("/login"); }}>Log out</DropdownMenuItem>
  </>;
  return <header className="relative w-full border-b border-[#DAD6D1] bg-[#F9F8F6]">
    <nav className="flex h-14 items-center justify-between px-6 text-[#26231E] xl:h-20 xl:px-[120px]" aria-label="Main navigation">
      <Link to="/" aria-label="Home"><img src={logo} alt="Logo" className="size-6 xl:size-11" /></Link>
      {memberVisible ? <div className="flex items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger aria-label="Notifications" className="relative cursor-pointer rounded-full p-2 hover:bg-[#EFEEEB]"><Bell size={22} />{unread && <span className="absolute right-1 top-1 size-2 rounded-full bg-red-500" />}</DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64 p-3">
            <p className="mb-2 font-semibold">Notifications</p>
            <DropdownMenuItem onClick={() => setUnread(false)}>Welcome to your personal blog{unread ? " • New" : ""}</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger className="flex cursor-pointer items-center gap-2 rounded-full border border-[#DAD6D1] bg-white p-1 pr-3" aria-label="Member menu">{avatar}<span className="hidden sm:inline">{profile.name}</span><Menu size={17} /></DropdownMenuTrigger>
          <DropdownMenuContent align="end">{menuItems}</DropdownMenuContent>
        </DropdownMenu>
      </div> : <div className="flex gap-2">
        <Link to="/login" className={buttonVariants({ variant: "outline", className: "!px-4 sm:!px-10" })}>Log in</Link>
        <Link to="/signup" className={buttonVariants({ className: "!px-4 sm:!px-10" })}>Sign up</Link>
      </div>}
    </nav>
  </header>;
}
