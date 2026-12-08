
import logo from "../assets/logo.svg";
import menuIcon from "../assets/menu.svg";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function NavBar() {
  return (
    <header className="relative w-full border-b border-[#DAD6D1] bg-[#F9F8F6]">
      <nav className="flex h-12 items-center justify-between px-6 xl:h-20 xl:px-[120px]">
        {/* Logo */}
        <a href="/" aria-label="Home">
          <img src={logo} alt="Logo" className="size-6 xl:size-11" />
        </a>

        {/* Mobile Dropdown Menu */}
        <div className="xl:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <button
                  type="button"
                  aria-label="Open menu"
                  className="cursor-pointer"
                />
              }
            >
              <img src={menuIcon} alt="" className="size-6" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={12}
              className="w-48 rounded-lg border border-[#DAD6D1] bg-[#F9F8F6] p-2 shadow-lg"
            >
              <DropdownMenuItem
                render={<a href="/login" />}
                className="flex h-12 cursor-pointer items-center justify-center rounded-full border border-[#75716B] bg-white px-4 text-base font-medium text-[#26231E] focus:bg-[#EFEEEB]"
              >
                Log in
              </DropdownMenuItem>

              <DropdownMenuItem
                render={<a href="/signup" />}
                className="mt-2 flex h-12 cursor-pointer items-center justify-center rounded-full bg-[#26231E] px-4 text-base font-medium text-white focus:bg-[#26231E] focus:text-white"
              >
                Sign up
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Desktop Log in / Sign up */}
        <div className="hidden items-center gap-2 xl:flex">
          <a
            href="/login"
            className="flex h-12 items-center rounded-full border border-[#75716B] bg-white px-10 text-base font-medium text-[#26231E] transition-colors hover:bg-[#EFEEEB]"
          >
            Log in
          </a>

          <a
            href="/signup"
            className="flex h-12 items-center rounded-full bg-[#26231E] px-10 text-base font-medium text-white transition-opacity hover:opacity-85"
          >
            Sign up
          </a>
        </div>
      </nav>
    </header>
  );
}
