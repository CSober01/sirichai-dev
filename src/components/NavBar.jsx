
import { Menu } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function NavBar() {
  return (
    <header className="relative w-full border-b border-[#DAD6D1] bg-[#F9F8F6]">
      <nav className="flex h-12 items-center justify-between px-6 xl:h-20 xl:px-30px">
        {/* Logo */}
        <Link to="/" aria-label="Home">
          <img src={logo} alt="Logo" className="size-6 xl:size-11" />
        </Link>

        {/* Mobile Dropdown Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger className="cursor-pointer xl:hidden">
            <Menu className="size-6" />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={0}
            className="mt-0 flex h-50 w-screen flex-col gap-6 rounded-none border-x-0 border-t-0 border-[#DAD6D1] bg-[#F9F8F6] px-6 py-10 shadow-md"
          >
            <DropdownMenuItem
              render={<Link to="/login" />}
              className="flex h-12 w-full cursor-pointer items-center justify-center rounded-full border border-[#75716B] bg-white px-4 text-base font-medium text-[#26231E] focus:bg-[#EFEEEB]"
            >
              Log in
            </DropdownMenuItem>

            <DropdownMenuItem
              render={<Link to="/signup" />}
              className="flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-[#26231E] px-4 text-base font-medium text-white focus:bg-[#26231E] focus:text-white"
            >
              Sign up
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Desktop Log in / Sign up */}
        <div className="hidden items-center gap-2 xl:flex">
          <Link
            to="/login"
            className="flex h-12 items-center rounded-full border border-[#75716B] bg-white px-10 text-base font-medium text-[#26231E] transition-colors hover:bg-[#EFEEEB]"
          >
            Log in
          </Link>

          <Link
            to="/signup"
            className="flex h-12 items-center rounded-full bg-[#26231E] px-10 text-base font-medium text-white transition-opacity hover:opacity-85"
          >
            Sign up
          </Link>
        </div>
      </nav>
    </header>
  );
}
